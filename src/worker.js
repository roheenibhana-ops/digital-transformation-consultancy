// Serves the static site from ./public and handles POST /api/lead.
import { EmailMessage } from 'cloudflare:email';

const FIELDS = [
  'name','company','phone','email','trade','leads_per_month','field_software','crm',
  'biggest_leak','sms_consent','consent_text','consent_at','page_url','referrer','submitted_at',
  'utm_source','utm_medium','utm_campaign','utm_content','utm_term',
  'fbclid','gclid','gbraid','wbraid','msclkid'
];
const DATES = ['consent_at', 'submitted_at'];
const REQUIRED = ['name', 'email'];

// Anti-spam quiz for the application form. The answers live here, not in the page.
const CHECKS = [
  { id: 'a', q: 'What do you swing to drive a nail?', a: ['hammer', 'a hammer'] },
  { id: 'b', q: 'What color is a stop sign?', a: ['red'] },
  { id: 'c', q: 'How many sides does a stop sign have?', a: ['8', 'eight'] },
  { id: 'd', q: 'What is 6 + 3?', a: ['9', 'nine'] },
  { id: 'e', q: 'Which is hotter, ice or fire?', a: ['fire'] },
  { id: 'f', q: 'What is 10 minus 4?', a: ['6', 'six'] }
];

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/check' && request.method === 'GET') {
      const c = CHECKS[Math.floor(Math.random() * CHECKS.length)];
      return new Response(JSON.stringify({ id: c.id, q: c.q }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
    }
    if (url.pathname !== '/api/lead') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });

    let form;
    try { form = await request.formData(); } catch { return new Response('Bad request', { status: 400 }); }

    // Honeypot: pretend success so bots learn nothing.
    if (form.get('company_website')) return new Response('ok');

    const row = {};
    for (const k of FIELDS) {
      const v = form.get(k);
      if (v === null || v === '') continue;
      row[k] = String(v).slice(0, k === 'consent_text' || k === 'biggest_leak' ? 2000 : 500);
    }
    for (const k of DATES) if (row[k] && isNaN(Date.parse(row[k]))) delete row[k];
    for (const k of REQUIRED) if (!row[k]) return new Response('Missing ' + k, { status: 400 });
    if (!/^\S+@\S+\.\S+$/.test(row.email)) return new Response('Bad email', { status: 400 });

    // The application form must pass the quick check. The scorecard has its own honeypot only.
    if (row.company !== 'Leak Scorecard') {
      const c = CHECKS.find(x => x.id === form.get('check_id'));
      const ans = String(form.get('check_answer') || '').trim().toLowerCase();
      if (!c || !c.a.includes(ans)) return new Response('Check failed', { status: 400 });
    }

    const extra = {};
    for (const k of ['leak_score', 'top_leak_1', 'top_leak_2', 'top_leak_3']) {
      const v = form.get(k); if (v) extra[k] = String(v).slice(0, 200);
    }
    const diyBot = String(form.get('diy_bot') || '').slice(0, 40);
    let saved = true;
    try {
      const cols = Object.keys(row);
      await env.DB.prepare(
        'INSERT INTO leads (' + cols.join(',') + ') VALUES (' + cols.map(() => '?').join(',') + ')'
      ).bind(...cols.map(k => row[k])).run();
    } catch (e) {
      console.error('D1 insert failed', e);
      saved = false;
    }
    // Email the owner straight away, also when the save failed so the lead is never lost.
    // Does nothing until the ALERT binding exists and ALERT_TO is set; never blocks or fails the lead.
    ctx.waitUntil(alertOwner(env, row, diyBot ? Object.assign({ diy_bot: diyBot }, extra) : extra, saved));
    if (!saved) return new Response('Could not save', { status: 502 });
    // Optional: add the person to the email tool so its automations can start.
    // Does nothing until MAILERLITE_API_KEY is set as a Worker secret.
    if (env.MAILERLITE_API_KEY) ctx.waitUntil(addToEmailTool(env, row, extra));
    return new Response('ok');
  }
};

// MailerLite: create or update the subscriber and put them in the right group.
// Scorecard completions go to the scorecard group, applications to the applied group.
async function addToEmailTool(env, row, extra) {
  try {
    const isScorecard = row.company === 'Leak Scorecard';
    const group = isScorecard ? env.MAILERLITE_GROUP_SCORECARD : env.MAILERLITE_GROUP_APPLIED;
    const parts = (row.name || '').trim().split(/\s+/);
    const isBot = /^Free bot check:/.test(row.biggest_leak || '');
    const fields = { name: parts[0] || '', last_name: parts.slice(1).join(' '), source: isScorecard ? 'scorecard' : isBot ? 'botcheck' : 'application' };
    if (!isScorecard && row.company) fields.company = row.company;
    if (row.biggest_leak && !isScorecard) fields.biggest_leak = row.biggest_leak;
    Object.assign(fields, extra);
    const body = { email: row.email, fields };
    if (group) body.groups = [group];
    const res = await fetch('https://connect.mailerlite.com/api/subscribers', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + env.MAILERLITE_API_KEY, 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) console.error('Email tool error', res.status, await res.text());
  } catch (e) {
    console.error('Email tool failed', e);
  }
}


// Instant email to the owner for every lead, through Cloudflare Email Routing (send_email binding ALERT).
// Setup: verify the inbox as a destination address in Email Routing for planfirststudio.com,
// then add the Worker secret ALERT_TO with that address. Until both exist this does nothing.
async function alertOwner(env, row, extra, saved) {
  if (!env.ALERT || !env.ALERT_TO) return;
  try {
    const from = env.ALERT_FROM || 'leads@planfirststudio.com';
    const one = s => String(s || '').replace(/[\r\n]+/g, ' ').trim();
    const isScorecard = row.company === 'Leak Scorecard';
    const isBot = /^Free bot check:/.test(row.biggest_leak || '');
    const subject = (saved ? '' : 'NOT SAVED: ') + (isScorecard ? 'Scorecard: ' : isBot ? 'Free bot check: ' : 'Application: ') + one(row.name) +
      (isScorecard ? (extra.leak_score ? ' (' + extra.leak_score + '/100)' : '') : (row.trade ? ', ' + one(row.trade) : ''));
    const show = [['Name', 'name'], ['Email', 'email'], ['Mobile', 'phone'], ['Business', 'company'], ['Trade', 'trade'],
      ['Revenue', 'leads_per_month'], ['Headache or score', 'biggest_leak'], ['Page', 'page_url'], ['Came from', 'referrer'],
      ['Source', 'utm_source'], ['Campaign', 'utm_campaign'], ['Ad', 'utm_content']];
    const lines = [saved ? 'New lead, saved.' : 'The database save FAILED. This email is the only copy of this lead.', ''];
    for (const [label, k] of show) if (row[k]) lines.push(label + ': ' + one(row[k]));
    for (const [k, v] of Object.entries(extra)) lines.push(k + ': ' + one(v));
    if (isScorecard) lines.push('', saved ? 'They saw their score. The results page links to booking, so check Calendly.' : 'They saw their results and were not told the save failed, so add them by hand.');
    else lines.push('', saved ? 'They were sent to the booking page. Check Calendly to see if they booked.' : 'They saw an error and were asked to try again, so they may send it twice.');
    lines.push('Reply to this email to answer them directly.');
    const replyTo = /^[^\s<>"@,;]+@[^\s<>"@,;]+\.[^\s<>"@,;]+$/.test(row.email || '') ? row.email : '';
    const raw = [
      'From: "Plan First Studio leads" <' + from + '>',
      'To: <' + env.ALERT_TO + '>',
      replyTo ? 'Reply-To: <' + replyTo + '>' : null,
      'Subject: ' + mimeWord(subject),
      'Date: ' + new Date().toUTCString(),
      'Message-ID: <' + crypto.randomUUID() + '@planfirststudio.com>',
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=utf-8',
      'Content-Transfer-Encoding: base64',
      '',
      b64(lines.join('\r\n')).replace(/.{76}/g, '$&\r\n')
    ].filter(x => x !== null).join('\r\n');
    await env.ALERT.send(new EmailMessage(from, env.ALERT_TO, raw));
  } catch (e) {
    console.error('Owner alert failed', e);
  }
}
function b64(s) { const bytes = new TextEncoder().encode(s); let bin = ''; for (const b of bytes) bin += String.fromCharCode(b); return btoa(bin); }
// Encoded words stay under 75 characters: at most 45 bytes each, never splitting a character.
function mimeWord(s) { const out = []; let cur = ''; for (const ch of s) { if (new TextEncoder().encode(cur + ch).length > 45) { out.push(cur); cur = ''; } cur += ch; } if (cur) out.push(cur); return out.map(c => '=?UTF-8?B?' + b64(c) + '?=').join('\r\n '); }

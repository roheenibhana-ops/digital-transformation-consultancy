# Project: Plan First Studio funnel

Static two-page funnel for a digital transformation consultant. It sells one solution (never say app), set up for the owner (done for you), to established home service businesses. The page books a free 30-minute call. Hosted on Cloudflare (Workers with static assets) from this GitHub repo. No build step, no framework.

## Files

- `public/index.html`: landing page: the owner's story, one job start to finish, the video, proof, application form (self-contained: inline CSS and JS)
- `public/scorecard.html`: the 11-question Leak Scorecard; collects name and email, then shows a score out of 100 and the top three leaks
- `public/privacy.html` and `public/terms.html`: plain-English privacy policy and terms, linked from the footers. Contact email info@planfirststudio.com; governing law is worded generically
- `public/robots.txt`, `public/sitemap.xml`, `public/img/og.png`: crawl hints and the social share image (LinkedIn link previews). Canonical and Open Graph tags point at planfirststudio.com
- `public/img/trades/`: eight free stock photos from Pexels (Pexels License: free for commercial use, no attribution needed; do not imply the people shown endorse the business). Photo IDs: roofing 33404248, concrete 37121405, builders 33405084, gutters 35153375, lighting 1472673, HVAC 5463575, landscaping 5231236, solar 9875418
- `public/img/clients/`: client logos in the scrolling "Businesses I've built for" strip on the landing page (Santa's Lights, Dunzo Gutters, Pro-Worx Construction, Alex Yu Team, Form + Function, Legacy Real Estate Team, Peninsula Osteopaths, A Better Way Realty, Jana Adams & Associates). Supplied by the owner; Peninsula's logo is white so it sits on a dark tile. Jana Adams & Associates stays: the owner confirmed she was a client (Dec 2026)
- `public/thanks.html`: booking page. Applicants land here straight after applying, and scorecard takers via "Book my call" (`?from=scorecard` swaps the heading and hides the application step; `&bot=1` adds the bot line for scorecard takers whose AI answer was costly, wrong or fine). `?from=botcheck` (free bot check) swaps the title, heading, steps and the ready list. The Calendly embed is prefilled from sessionStorage `pfs_lead` (name, email, a1 business, a2 headache or score summary)
- `src/worker.js`: serves the site and handles `POST /api/lead`, saving each lead to the Cloudflare D1 table in `db/schema.sql`
- `wrangler.jsonc`: Cloudflare config (assets folder `public/`, D1 binding)
- `CLAUDE.md`: this brief
- `README.md`: deploy steps
- `GHL-SETUP.md`: old GHL build sheet for the previous free-audit funnel; GHL is deferred, kept for reference

## Visual first (owner, 2026-12-24)

"The lander is very wordy. Make it all visual to tell the same story." Every section makes its point with a picture (icon rows, the app hub, the plan fork, paper card to report card, rules lanes, bill bars and funnel, proof tiles) and a few words. Do not add paragraphs back: if something needs explaining, put it in the "See the full list" fold in the $5,000 panel or in the FAQ. Pictures use real numbers or are marked as an example. The exact terms (guarantee, $2,500 plan, fees not included, licence) stay on the page.

## The page now (owner, 2027-01-01; wins over everything older below)

Owner: "better storytelling. Not selling AI. But selling the solution", "I am trying to save your marriage, give you more family time, get you more customers", "should we even put the price if we're trying to sell a solution".

- **It is Mike's story** (owner, 2027-01-01: "get better at storytelling", then "rewrite the page and posts as Mike"). Mike owns a gutter company. He misses his daughter's goal answering a text ("Did you see it, Dad?" "He said yeah."), then his week, then Kim's job goes through without him, then the same field and "She scored again. He was looking right at her."
- Cast, all made up and the page says so ("They're all made up. You've probably been Mike."): Mike, his wife Jess, his daughter, Danny (crew), Kim (customer, dog Biscuit), Linda (quote he never followed up), Bob (rain day), Sue (dog Moose). Keep their facts the same everywhere.
- Storytelling rule: one person, one moment, something happens, a short last line, and a picture. Not a list of problems with a sales line. True stories (the paper card, the real numbers, the testimonial) stay true and never have Mike in them.
- **Pictures must look like real photos, never drawings or 3D characters** (owner, 2027-01-01, about the drawn scenes: "looks worse than a 2 year old's drawing"). The story pictures in `public/img/story/` (game, goal2, dog, table, truck, bed) are AI made, from the owner's own picture of Mike: a man in his mid forties, dark wavy hair, stubble, plain navy hoodie. Mike, his daughter, his wife Jess (long auburn hair) and Danny (grey t-shirt, work gloves) must look like the same people in every picture. No words or logos inside a picture; the words stay ours, in the page. The line under `.wk` says the people and the pictures are made up: keep it. The hero moves (`.miss`): the customer's text pops up, his answer pops up, and his daughter celebrates behind him; `#goal` shows `goal2`. The trades photos below stay real stock photos (Pexels License). Reduced motion is respected.
- **Story pictures fill the space** (owner, 2027-01-02, with two example pages: "like fill image"): the hero (`.hx`), the second goal (`.goal2`) and the last call (`.last2`) run edge to edge and fade into the dark page, with a big headline over the faded part. His week (`#week`) is small cards on purpose: she had the big version put back to cards the same day because it "looks less AI that way". Never cover a face with text. She may ask for the old look back: revert the commit that added this line.
- **The offer** (owner, 2027-01-02: "yeah that's it"): "If I took one job you hate off your plate by next week, which one would it be? Give me 7 days. You don't pay until it's gone." Section `#deal`, right after the second goal. They tap writing quotes, chasing quotes or planning tomorrow, which opens the form with that job filled in (never over their own words). First 7 days that job's gone and they pay; two more jobs in the next 3 months at the same price; then a monthly fee. The 7 days start once the logins are in and the team has been talked to. The price, and what "gone" means, are in writing first. The hero, top bar, sticky bar, how it goes, form, FAQ, last call and `thanks.html` all say the same thing: change them together. "One new company a week" is a promise: take it down if it stops being true.
- **No price anywhere on the site, in posts or in ads.** The page says "One fixed price, in writing, before I start." Prices are talked about on the call. This replaces "the $1,000 is the only price".
- One button, "Book a free call", books the free 30-minute call.
- AI, Grok, Claude and ChatGPT only come up near the bottom (FAQ, the bill, the bot check).
- Never promise more customers. Say what gets answered and followed up.
- **Never call it an app** (owner, 2027-01-01: "Don't say app. Call it a solution"), on the site, in posts, ads or the video. Only the tools owners already use (Jobber, CompanyCam and so on) are apps.
- **Say "One solution to ..."**, never "I set up one solution that ...", and do not talk about testing it on their jobs (owner, 2027-01-01).
- The Jobber, CompanyCam and GoHighLevel animation (`.joins`, "Keep the apps you've got.") stays: the owner asked for it back on 2027-01-01.
- Page order: hero (Mike at the game), his week (`#week`), one job (`#jobs`), the second goal (`#goal`), the offer (`#deal`), video, the apps animation, what Mike got back, proof (`#proof`), logos, how it goes (`#offer`), form (`#apply`), who (`#who`), FAQ (`#faq`), the AI bill (`#bill`), free bot check (`#botcheck`), last call. Keep the ids `#bill` and `#botcheck`: the ads link to them. `#plan`, `#vid` and `#packages` are gone.
- Video: `public/img/one-job.mp4` (gutters, 16:9, just under two minutes, made-up company), plays on click, loaded whole as a blob.
- Taken off: the live $500k counter, the $1,000 plan panel, the jobs you're sick of list and the plan video. Do not add them back unless asked.

## The offer before (owner, 2026-12-26; background)

The offer is **the plan: $1,000 fixed**. The owner: "before you let a bunch of bots loose", "all these tradies are using Grok, they can feed it my plan", "I can build it out later", "AI will only give you what you ask, it's not going to come up with the ideas for you".

1. Free 30-minute fit call.
2. The plan, $1,000: about four hours with the owner and crew, then how a job goes through the business, where time and money are lost, what to fix first, the rules, what the bot checks before it texts, when it asks a person, which apps connect, which AI and its rough monthly cost and limit, the first job written out step by step to paste into Grok, ChatGPT or Claude, what to test, and a call to go through it. Don't like it? Money back within 7 days of getting it (they can't use the plan after a refund). Otherwise it is theirs to use for their own business.
3. Optional build, now or later: a fixed price quoted once the plan is done (full setup plus the first job). The system underneath stays licensed.
4. Optional upkeep, quoted for each client.

The $1,000 is the only price on the site and in posts and ads. No build or monthly price is published (owner, 2026-12-27: focus on the offer and getting leads, "then take the call and gauge").

This replaces "$5,000 fixed", "Don't like the plan? Pay nothing", the $2,500 keep the plan price, and the rule against saying the plan is theirs.

Always name all three: Grok, Claude or ChatGPT. Never say the customer is scared (owner, 2026-12-26: "I don't think they're scared. But if you want a long term sustainable process with the best implementation plan then get me to do the plan, minimum").

Voice (owner, 2026-12-26: "no, you put AI talk in there"): write how the owner talks. Short, plain, a bit blunt. No clever product names (it is just "the plan"), no slogans in threes, no "not X, but Y".

Page order (owner, 2026-12-26: "remove some of the unnecessary stuff"): hero, the plan vs no plan video (`#vid`, right under "Don't build without a plan."), the $1,000 panel, what are you sick of, the app hub, why me and the bill, form, a real plan (`#packages`), three demo cards, 3-minute check, bot check, logos, proof, who, FAQ, last call. Cut: the leak calculator, the three steps, four of the seven demo cards (the video shows them), the quote simulator screenshot, the Claude Max note, six of the swap rows. Do not add them back unless asked.

Video: `public/img/plan-wide.mp4` (16:9) and `plan-tall.mp4` (4:5, phones and Instagram), 35 seconds, no sound, made up data labelled "Demo data". Loaded whole as a blob because iPhones will not stream a video from a host that ignores byte ranges.

## Older notes on the offer (background)

Positioning (owner, 2026-12-24: "it's not about quotes, it's about building a fully functional AI system to automate all your tasks, from a BA not just an idiot"): "I work out how your business really runs, then build one AI system that does the busywork." Everything lives in one app on the client's own accounts. Lost quotes are one example (the calculator, the scorecard and the live counter stay as that example), not the whole pitch. (Older wording: "I find where quote requests go cold and jobs slip away, then build the app that fixes it.") The owner's title is "digital transformation consultant" (owner, 2026-12-26; it was "technical business analyst"). Her nine years were in business analysis, so never write nine years as a digital transformation consultant. She builds with AI: not a developer (owner, 2026-12-24: never imply it), not a marketing agency, not a prompt engineer. Every build is custom: it works around the client, not the other way round, and gives them "a full handle on your business in one app" (owner, 2026-12-24). The two big gripes with AI are cost and mistakes (owner): the answer is fixed rules for prices, days and who gets a text, with AI only reading and writing. Say "less to get wrong" and "fewer mistakes", never "no mistakes", and never "rules engine" or "code" in copy. Real bill (owner gave the screenshot, 2026-12-24): $43.90 of AI over 23 days of use (Nov 24 to Dec 16; the client moved to their own AI account on Dec 17, so never call it a full month). The unhappy customer scan went through 69,294 texts, 18,908 call records and 6,079 GoHighLevel conversations in 76 minutes for about $6.50, with fixed rules first and AI reading 1,985 conversations. The Nov 25 spike (about $10) was reading 20,650 old texts plus chats and calls for the house voice and content ideas. AI running cost only, not the build. Never name the client next to it. The "$750 in 5 days" before figure may sit beside it only with the note that the two do different jobs. The owner recalls about $1,200 a week for the old tool: do not publish that without a bill. Claude Max credit ($100 a month of API credit, claimed by linking a Console organization; checked 2026-12-24 at platform.claude.com/docs/en/about-claude/api-credits-for-subscribers): recheck before reusing, and never call it "free" without saying the plan is paid.

Who it's for: high-ticket home service companies (roofers, concreters, builders and remodelers, plus gutters, exterior and lighting, HVAC and solar), roughly $500k+ a year, 5 to 50 staff, owner close to the work. Jobs are quoted and the quote follow-up is where money leaks. This is the only market for now (decision Nov 2026): do not broaden copy to clinics, firms or "any service business" without being asked.

Hook (2026-12-24, replaces "Are you losing money on quote requests?"): the hero reads "Your busywork, automated. $5,000 fixed." and the `#offer` section right below it (pick the job you hate most: red cross and green tick rows of jobs owners are sick of and what the app does instead, "This app will know more about your customers than you do" with the apps it hooks up to, then the $5,000 panel with everything included; owner, 2026-12-24) is the whole pitch, and the application form comes straight after it (owner, 2026-12-24: "form needs to be higher up and way more CTAs"), with a button at the end of every section and a follow-along bar on phones and computers. The owner left the headline to Claude ("whatever angle is going to sell"). Ads are hand-drawn style statics that link to /scorecard, which is still the quote leak scorecard.

Funnel (owner's decision, 2026-12-24: one simple offer, "5k fixed, get it built, with a monthly retainer", each client custom): landing page (calculator, scorecard, application) -> free fit call (30 min) -> fixed price build -> monthly retainer. There is no separate paid discovery any more: do not bring back "discovery" or "credited to your build" in copy ($2,500 is only the price of keeping the plan without the build).

1. Fit call: free, 30 minutes. Agree the one problem worth fixing first.
2. Build: $5,000 fixed per build. Starts with the owner kickoff, crew and office interviews and a tool and data audit (about four hours of the client's team time), then a written plan, then the build goes live on the client's accounts. The scope is agreed in writing before work starts; a bigger job is split into builds, each at the same fixed price. The written plan is included when they go ahead. The first build includes setting up the entire infrastructure (accounts, database, hosting, AI, connections, the client's app) plus the first job automated (owner, 2026-12-24). The full list of what the $5,000 includes is the "Everything you get" panel in `#offer`; the client chooses the AI (Claude, ChatGPT, Grok or another; owner, 2026-12-24), and AI and software fees are paid direct, not included. Below it, "You know your trade. I know how to get this built." is the reason to hire her (owner, 2026-12-24: "a trade is not a dev"; she built one from scratch and knows how not to waste money on AI credits). That section tells the paper card story (owner, 2026-12-24): the first idea was a phone form for the crew, she made the system read the paper card they already fill in. Never name who suggested the form. Write for a tradesperson: no "infrastructure", "database", "hosting" or "code" in the copy.
   Guarantee (owner's yes, 2026-12-24): "Don't like the plan? Pay nothing." She walks them through the plan; they can stop there, before the build starts, and owe nothing, but they do not keep the plan. To keep the written plan without the build it is $2,500 (owner, 2026-12-24). Never write that the plan is theirs to keep either way.
3. Monthly retainer: from $1,500 a month (the owner left the figure to Claude; each client is quoted for their own scope). The app, follow ups and scoreboard kept running, fixed and improved, plus monthly team coaching. Optional (owner, 2026-12-24: "by the time I'm done you can take over or I can maintain"): the client is shown how to run it, or the owner looks after it. Always talk through both before the build starts. Taking over means running it for their own business; the underlying system stays licensed.

Everything runs on the client's own accounts. Their data, their accounts and their setup are theirs, and nothing is locked to the owner. The underlying system and methods stay Plan First Studio's, licensed to the client for their business, so the base can be reused for other clients (owner's decision, Dec 2026). The client agreement must say the same. Admin access stays with the owner until the final invoice is paid.

Platform-agnostic: works with the client's own CRM and field software as long as there is a usable API.

Free bot check (Dec 2026, owner's decision): for owners who built their own bot (ChatGPT, Grok and the like). A free 30-minute call, no written report; it covers why the bill is what it is, where the bot could text a customer the wrong thing, and what it can't see. The next step is the fixed price build. On the site: the `#botcheck` band below the scorecard box (the hero does not mention it), a link in the DIY FAQ answer, and a bot mode on the application form (`data-mode="bot"`, switched by any `#apply` link with `data-mode="bot"`). Bot mode prefixes `biggest_leak` with "Free bot check: ", sends people to `thanks.html?from=botcheck#book`, the owner's alert email subject starts "Free bot check: " and the MailerLite source is `botcheck` (any future applied group automation should branch on source). Same Calendly link as the fit call.

## Hard rules

- Never promise leads, rankings, traffic or specific revenue. The line is: "I don't sell leads. I stop you losing the ones you have."
- Do not use the words "snapshot", "template" or "plug-and-play" to describe the service.
- Owner's instruction (Nov 2026; the hero headline and the offer were changed on the owner's say on 2026-12-24): the homepage and scorecard follow the owner's mockup exactly, including the named client findings (Santa's Lights, Dunzo Gutters), the live counter built on the real $500k-a-year leak figure, and the scorecard's rough yearly cost. Do not change these without being asked.
- Do not mention any real client by name (including Clark, Santa's Lights, Dunzo Gutters) and do not publish real screenshots or numbers without the owner confirming the client's permission.
- Never invent statistics. Unknown numbers stay as `[X]` inside `<span class="todo">`.
- SEO and blogging are intentionally NOT part of the offer. Do not add them.
- The site is live at planfirststudio.com and indexable (launched Nov 2026). Keep `<meta name="robots" content="noindex, nofollow">` permanently on thanks.html.
- Company name: Plan First Studio (planfirststudio.com). The brand placeholder has been replaced everywhere on the site.

## Design

Dark, high-contrast, direct. Background `#0B0C0F`, panels `#15171C`, amber `#FFB020` for actions, blue `#3B82F6` for the "leak" accent. Bebas Neue for headings, Inter for body (Google Fonts). Rotated blue marquee band, big numerals, calculator sliders. Plain English. Avoid generic template-looking sections.

All placeholders use the `.todo` class (amber dashed highlight) so they cannot be missed. Check every change at 1280px and 390px widths and confirm no horizontal scroll.

## Config (bottom of index.html)

```js
var CONFIG = { webhookUrl: "/api/lead", thanksUrl: "thanks.html" };
```

- `webhookUrl`: the lead destination, currently `/api/lead` (the Worker in `src/worker.js`, which saves to D1). The application form and scorecard reuse the existing columns: `company` = business and website, `leads_per_month` = yearly revenue band, `biggest_leak` = the headache (or the scorecard summary). Only `name` and `email` are required. For GoHighLevel use a workflow with an Inbound Webhook trigger. It posts form-encoded with `mode: 'no-cors'`, so no CORS setup is needed, but the response cannot be read.
- Fields sent: name, company, phone, email, trade, leads_per_month, field_software, crm, biggest_leak, sms_consent, consent_text, consent_at, page_url, referrer, submitted_at, plus any `utm_*` params and ad click IDs (`fbclid`, `gclid`, `gbraid`, `wbraid`, `msclkid`) present in the landing URL.
- Ads: conversion events fire on `thanks.html` (placeholder block at the bottom, commented out). Base pixel/tag code goes in the `<head>` of both pages. Leads must land in a CRM with attribution and instant reply, not a spreadsheet.
- `thanksUrl`: after a confirmed save the application form sends people to `thanks.html#book` to pick a time.
- Application fields: name and email required; mobile (optional, for the fit call only, never marketing texts: there is no SMS consent wording), business, website (optional), trade and revenue band required, headache. The scorecard asks one extra unscored question (built their own AI bot?) when the AI answer is not "No"; it goes into `biggest_leak` and `diy_bot`.
- If `webhookUrl` is empty the form only logs to the console and redirects. Nothing is saved.
- Anti-spam: the application form has a honeypot plus a "quick check" quiz. `GET /api/check` returns a random question; the answers live only in `src/worker.js` (`CHECKS`) and `POST /api/lead` rejects a wrong or missing answer with 400 (the scorecard is exempt and uses the honeypot only). If spam still gets through, upgrade to Cloudflare Turnstile.

## Social media (Dec 2026)

Claude runs the Plan First Studio Instagram through Buffer (organization "My Organization", the planfirststudio Instagram channel). Owner's rule: every new post is saved as a Buffer DRAFT for the owner to approve; never schedule or publish one directly. Posts go out at 14:00 UTC, at most one a day, Monday to Saturday, and nothing between Christmas Eve and the first working day of January apart from Dec 28 to 30. Copy follows the hard rules above (no invented numbers, home services only) and the ownership wording: the client's data, accounts and setup are theirs, the underlying system is licensed. Never "once the final invoice is paid, it's yours" or "your system".

January posts (owner, 2027-01-01: "rewrite the January posts to match"): 14 of the 21 were rewritten as short picture stories that match the page and saved as drafts on their own dates, waiting for the owner's yes, with Jan 25 (its first slide said app). The other 6 (Jan 7, 9, 12, 13, 15 and 20) stay as they were. No price for the service and no "$1,000 plan" in any post. Use US words ("call", not "ring"). Later the same day 11 of them (Jan 4, 5, 6, 8, 14, 18, 19, 21, 22, 23 and 27) became Mike stories, one moment each; Jan 11, 16, 25 and 26 are true stories and stay without him.

## Paid ads (Dec 2026)

Three static ads around the real AI bill are drafted for January (two bills, who needed a call, free bot check). They link to `/?utm_...#bill` and `#botcheck`, so keep both ids on the page. The lead alert email shows the campaign and the ad from the utm tags. The ads still talk about the $1,000 plan and must be rewritten to match the page before any launch: no price for the service in an ad (owner, 2027-01-01). Keep "the two do different jobs" next to the $750 figure. No spend or launch without the owner's yes.

## Open TODOs

1. Name the state or country in the terms' governing-law line once the business is formed (it currently says "where Plan First Studio is established"). Contact email is info@planfirststudio.com (forwarding is set up in Cloudflare Email Routing).
2. DONE (Dec 2026): applicants and scorecard takers go straight to the Calendly embed on `thanks.html`. When ad pixels go live, fire the Lead event on arrival and a separate Schedule event from Calendly's `calendly.event_scheduled` message, and tag `from=scorecard` apart.
3. DONE: the owner confirmed all clients (Clark, Bryant at Pro-Worx and the realtors and clinics in the logo strip) are fine with being named, and with the screenshots and testimonial. Do not raise client permission again.
4. Add base pixel/tag code to the `<head>` of all three pages when ads start.
6. DONE (2026-12-21): test submissions sent from the live site (application form and scorecard), both returned 200 and reached the booking and score pages; the owner deleted the test rows from D1 `leads`.
7. Write down what one $5,000 build and the monthly retainer include, so scope stays fixed. Also still to decide with the owner: when the $5,000 is paid (the site does not say).

## Possible next work

- Trade-specific variants (roofing, concrete, builders): swap the eyebrow, pain list and proof section only. Keep structure.
- DONE (Dec 2026): the Worker emails the owner each lead (`alertOwner` in `src/worker.js`, send_email binding `ALERT`, from `ALERT_FROM`), also when the D1 save fails. It needs the inbox verified as a destination in Cloudflare Email Routing and the Worker secret `ALERT_TO` with that address (kept out of this public repo). Set up and tested live on 2026-12-21: a test application arrived in the owner's inbox (not spam).
- Follow-up email and text sequence copy for form submitters.

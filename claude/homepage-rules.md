# Homepage rules (src/data/home.json)

> **Scheduled runs (from 18 Dec 2026):** read `claude/daily-run-card.md` first and follow it. This file is reference only: open it just for the section the card names. Do not read it in full at the start of a run.

## Lead (`lead`)
- The site updates once a day at 8:00 am Dhaka (owner decision, 26 Nov 2026). Each run sets a new lead.
- NGO and development stories always take priority over politics or business.
- Fields: `slug`, `label` ("Sector · Topic", e.g. "Labour · Garments"), `headline`, `summary` (one or two sentences).
- When a running story moves on (e.g. a new figure), publish a new story and make it the lead rather than rewriting the old one.

## Lead carousel (owner request, 13 Dec 2026)
- The homepage hero is a carousel: the lead, then the next 3 stories of the day in home.json order (`alsoToday.slug`, then `plus`). Only stories with a photo go into it; a story without one is skipped and the next is used.
- Stories in the carousel are not repeated below. The "Also today" section starts from the next story in the same order, and "More from today" lists the 6 after that. No change to home.json is needed: keep filling `lead`, `alsoToday` and `plus` as before, most important first.
- Every story near the front of `plus` should have a photo, so the carousel always has 4 slides.

## Lead photo (owner rule, 24 Nov 2026)
Every lead story must have a photo. Never publish or keep a lead with `"image": null`.
1. Write `photo-searches.json` with 2 to 4 searches for the lead (e.g. {"lead1": "garment factory Gazipur", "lead2": "sewing machine Bangladesh"}), commit and push it to main. The photos.yml workflow searches Wikimedia Commons and Openverse on GitHub (this works even when the cloud session cannot reach Commons) and pushes contact sheets and JSON to the `photo-candidates` branch.
2. When the branch updates (a few minutes), `git fetch origin photo-candidates` and read `<key>.json` and the numbered `<key>.jpg` contact sheet. Pick a landscape photo that fits the story and passes the checks in `devlens-needs-images.md` (licence, no identifiable politicians, no party posters, no identifiable children or victims).
3. Add the pick to `photo-queue.json` with the lead's `slug`, the candidate `url`, a NEW unique `path` under `/media/YYYY/MM/`, `alt`, `credit`, `creditUrl` and `focusY`, then push. The fetch job downloads and crops the photo and sets `image` on the post.
4. Open the saved file and the live lead to check it before finishing.

If no photo of the event itself is available, use any other publicly available photo that is public domain or under an open licence (CC0, CC BY, CC BY-SA), for example from Wikimedia Commons, Openverse, Flickr Commons or government sources such as PID. A general photo of the subject is fine (e.g. a factory floor for a wage story, a clinic for a health story); for a running story, start the credit with "File photo". Rules that still apply:
- Credit the author and licence and link to the source page.
- Never reuse an image already on the site; use a new file path.
- Do not use photos marked NC (non-commercial) or ND (no derivatives), and do not use newspaper or agency photos (see `devlens-needs-images.md`).
- The lead never goes out without a photo.

## Also today (`alsoToday`)
- The main item (`slug`, `label`, `headline`, `summary`) is the second most important story of the day.
- The previous lead moves into Also today. If the new lead replaces it on the same topic, put the old lead into `plus` instead of the main item.
- `plus` is a list of slugs. New stories go to the front, newest and most important first; the homepage shows the first 6. Keep older slugs after them and do not duplicate any.

## Key numbers (`numbers`) and pills
- These no longer show on the homepage (owner request, 28 Nov 2026). They appear as "Latest figures" at the top of the Data page (/data/), above the dashboards and the indicator table. Since 30 Dec 2026 the page leads with the three items whose `compare` values changed most, shows the next six and folds the rest (`src/components/LatestFigures.astro`).
- Three items, newest first: `topic` (short sector label, e.g. "Health" or "Labour · Garments"), `value`, `label` (one sentence), `source` ("Organisation, Mon YYYY", or "Organisation, via Outlet, Mon YYYY"), `url` (required: the original report, or the outlet named in `source`) and `story` (the slug of the Devlens story, if there is one). The Data page shows both as links under the figure (owner request, 30 Dec 2026).
- The same rule holds for the Data page table (every Source cell is a link) and for dashboard headline figures (`url` in each `kpis` item in `src/data/dashboards.json`).
- Only official figures or figures from named research institutes, never from opinion pieces.
- Optional `compare` draws two bars under the figure when the source gives an earlier value: {`beforeLabel`, `before` (number), `beforeText`, `nowLabel`, `now` (number), `nowText`}, e.g. "A year earlier" 46 / "46%" against "Now" 55 / "55%". Use it only when both values come from the same source.
- The homepage counts for research and key figures are worked out at build time (22 Dec 2026): the research total comes from the Research page list, the figures total from the rows of the Data page table. `pills.keyNumbers` and `pills.newReports` are no longer used; do not update them. `pills.fundingOpen` = open items on the funding page.

## Funding box (`funding`)
- Items with `title`, `funder`, `deadline` (YYYY-MM-DD), `url`. Remove items past their deadline; keep it in step with the funding page.
- The homepage shows this list in the funding band under the jobs band (owner request, 6 Dec 2026; layout reworked the same day for clarity): heading, intro and buttons on top, a chip row (Closing this week plus one chip per call type, counts from src/lib/funding.js), the three soonest deadlines as cards side by side ("Closing soonest"), then every other open call grouped by This week, Next week, Later and Rolling. The grouped list is open by default on wide screens and folded on phones. Keep short, clear titles (under about 70 characters) and the funder's short name, and use the same `url` as the funding page row so the call type matches. Add every new call here as well as on the funding page.

## Devlens Special (`special`, `pinnedSpecials`)
- See `devlens-specials-pipeline.md`.
- When the lead is itself the newest Special, the homepage Special box shows the previous Special so the same photo doesn't appear twice.

## Design (28 Nov 2026)
- Headlines use Source Serif 4; body and labels use Manrope. Green is the only brand colour; orange is for urgent items (deadlines, helplines, campaigns). Use one orange, `--orange` (#c2410c), for deadline badges and dates in both the jobs and funding bands (24 Dec 2026).
- The homepage no longer has Latest stories or a separate Closing soon section (owner requests, 28 Nov 2026; the jobs section now has Closing soon and Featured tabs, jobs only), Fresh evidence, Sector toolkit or the Share-your-work box; stories beyond "More from today" are reached through News and the category pages; Research and Resources are reached from the menu and footer.

- Year in Review layout (owner request, 26 Dec 2026): progress bar, newest report as a wide feature with its key figure, then one grid of cards: other published reports, the `extras`, and reports still to come with their `due` date from home.json. Nothing appears twice. /category/year-in-review/ shows published reports as photo rows with the key figure and source, then "Coming next".

## Spotlight (`spotlight`)
- For time-limited events (e.g. COP31). It shows between `start` and `until`. Update `today` during the event.
- Optional fields: `theme` ("orange" gives the orange campaign colours), `todayLabel`, `watchLabel`, `linksLabel` (section headings), and `strip` ({`text`, `url`, `help`, `helpUrl`}), which shows a slim coloured bar under the header on every page while the spotlight runs.

### 16 Days of Activism (owner request, 26 Nov 2026): update EVERY run until 10 December 2026
The orange spotlight `16days-2026` runs from 25 November to 10 December 2026 (theme "Ensure justice, protect survivors, end impunity"). It hides itself after 10 December; do not delete it before then. Every daily run (8:00 am Dhaka):
1. Research fresh 16 Days content from the last 24 to 36 hours: campaign events and statements (Ministry of Women and Children Affairs, UN Women, UNFPA, UN in Bangladesh, embassies), NGO and rights-group activity (MJF, BLAST, ASK, Odhikar, Naripokkho, Bangladesh Mahila Parishad, BRAC, ActionAid, Plan, Care and others), new data on violence against women and girls (police, ASK, Odhikar, BBS, One-Stop Crisis Centres, 109 helpline), court cases, law and policy changes, Rohingya camp GBV, and Bangla press coverage.
2. Publish at least one new story on it each day (more when there is news), tagged `gender-based-violence-gbv-prevention-and-response` plus other fitting tags, with a NEW photo (free-licence route; PID photos of official 16 Days events are fine). Add each new slug to the FRONT of `spotlight.stories`.
3. Rewrite `spotlight.today`: set `date` to today ("27 Nov"), write 3 to 5 sentences on what happened since the last update, with `sources` (name and URL; Devlens stories may be linked as "/YYYY/MM/DD/slug/"). Never repeat yesterday's text.
4. Do not add a "What to watch" block to this spotlight (owner decision, 26 Nov): keep `spotlight.watch` as an empty list. Update `strip.text` and `strip.url` to point to the newest 16 Days story.
5. Key dates to cover: 29 November (International Women Human Rights Defenders Day), 3 December (International Day of Persons with Disabilities, link to violence against women with disabilities), 9 December (Begum Rokeya Day, Rokeya Padak), 10 December (Human Rights Day, campaign close). On 10 December publish a wrap-up of the 16 days.
6. Keep the help links (109, 999) in `spotlight.links`. The data panel (`spotlight.data`) replaces "What to watch": every item needs `value`, `label`, `url` (the ORIGINAL source: report PDF, official release or the news report that first published it) and `source` (short name). Update or add items when new official figures appear. Facts only from sources; follow devlens-writing-standard.md.
7. After 10 December, leave the data in place (the site hides it) and stop these updates.

## Christmas Day (`christmas`, owner request, 25 Dec 2026)
- Greeting strip above the header on every page (same layout as the 16 December Victory Day banner), lights and snow for 25 December only (`src/components/Christmas.astro`). It removes itself after `until` (Dhaka date). For another year, change `start` and `until`; scheduled runs leave it alone.

## New Year's Day (`newYear`, owner request, 1 Jan 2027)
- Same idea as Christmas Day: greeting strip above the header on every page, festoon lights, and fireworks with falling confetti in the homepage carousel, for 1 January only (`src/components/NewYear.astro`). It removes itself after `until` (Dhaka date). For another year, change `start`, `until` and the year in `bangla`; scheduled runs leave it alone.

## DevLens Year in Review (`yearReview`, owner request, 23 Dec 2026)
- **Changed 2 Jan 2027 (owner left the choice open):** the homepage shows only a slim band after Funding (`src/components/YearReviewStrip.astro`): a link to /category/year-in-review/ and one chip per report. It hides after `until`, now 31 January 2027. This replaces the large section and the 15 January date described below. `lead` and `extras` still shape the category page.
- A homepage section below the lead carousel, built like the 16 Days spotlight. It shows between `start` and `until` (15 January 2027), then hides itself. Do not remove or move it before then.
- `parts` lists the eight reports in the order of the owner's editorial calendar (owner requests, 24 and 26 Dec 2026): Climate adaptation, Rohingya response, Localisation, LDC transition, Social inclusion, AI in development, Human rights, Aid financing (last). The numbers on the page come from this order, so do not reorder, add or remove parts. Each part has `sector`, `question`, one key figure (`value`, `text`, `source`, optional `url`) and `story` (a Devlens slug, linked as background until the report is out). When a report is published, set its `slug`: it loses the "In preparation" note, and the newest report becomes the homepage feature. /category/year-in-review/ (`YearReviewDesk.astro`) uses the same list. Reports use category `year-in-review` (first) plus `analysis`, which gives the story page its green and gold colours. Not `devlens-special`, so the homepage does not show the same story twice.
- `lead` ({`slug`, `label`, `button`}) pins one story as the section's large feature, on the homepage and on /category/year-in-review/. Set on 31 Dec 2026 to Devlens People of the Year 2026 (owner request). Without it the newest report is the feature. Scheduled runs do not change it.
- `extras` holds section stories outside the calendar (Health and the overview), listed under the feature. Update a figure in `parts` when a newer official one is published on the site.
- Colours (owner's palette): #0FA968, #065A38, #081812, #111815, #D4A017, #F2C94C, #F6FBF8, #FFFFFF. No gold text on white. In charts, gold marks the bar to notice.
- The reports are drafted and approved with the owner. Scheduled runs do not write or publish them.
- Owner's schedule (agreed 26 Dec 2026): Rohingya response published 26 Dec at the owner's request; the rest at 11:00 Dhaka, set with `publishAt`: 27 Dec Localisation, 28 Dec Social inclusion, 29 Dec AI in development, 30 Dec Human rights (added 26 Dec), 31 Dec Aid financing. Changed by the owner on 30 Dec 2026: Human rights (30 Dec) and Aid financing (31 Dec) go out with the morning update, `publishAt` 08:00, not 11:00. The morning run does not rewrite them; it checks they are live after its deploy and names them in its report. The owner sees each draft the evening before; it publishes on time unless the owner asks for changes. The daily run leaves these posts and their `publishAt` alone.
- Data rule (owner, 26 Dec 2026): build these reports on real sector data from the original publishers (UN tracking, agency reports, surveys, government and donor documents), not only on stories DevLens has already published. Open and cite the original; link DevLens stories as background.

## Events page (owner request, 26 Nov 2026): update EVERY run
The Events page (`/events/`) is built from `src/data/events.json` by `src/pages/events.astro`. The page sorts each event into "Happening now", "Coming up" or "Recent events" by today's Dhaka date, so do not move items by hand. Every run:
1. Research events for the next 60 days that matter to Bangladesh's development sector: conferences, dialogues, report launches, consultations and comment deadlines, trainings and webinars, donor and UN meetings, campaigns, and international or national days (for example World AIDS Day, Human Rights Day, International Migrants Day, Begum Rokeya Day, International Mother Language Day, International Women's Day, World Health Day, World Environment Day, World Refugee Day). Sources: UN agencies in Bangladesh, ministries and PID, NGO and think-tank sites (CPD, BIDS, SANEM, BIGD, ICCCAD, icddr,b, MJF, TIB, BLAST, ASK and others), university and conference sites, and newspaper reports ("will be held", "to be held", "set to host").
2. Add each new event to `events.json` with `id` (unique, kebab-case), `start` and `end` (YYYY-MM-DD; the same date for a one-day event), `kind` (Conference, Dialogue, Workshop, Launch, Consultation, Campaign, Observance, National day, Deadline, Summit, Court ruling, Meeting), `place`, `title`, `organiser`, `summary` (one or two plain sentences: what it is and why it matters to NGOs), `url` (the organiser's own page or the news report that announced it) and `source` (short name). Only list events confirmed by a named source; never guess dates.
3. When Devlens publishes a story about an event (before or after it), add the story's slug as `coverage` (and optionally `coverageLabel`). The build fails if the slug does not exist, so check it.
4. When an event has happened, rewrite its `title` or `summary` to say what came out of it (decisions, figures, quotes from the source) and add the Devlens story as `coverage`.
5. Add notable events that Devlens covered in the last day (dialogues, launches, conferences) to `events.json` so "Recent events" stays current. The page shows the 12 most recent.
6. Remove events that ended more than 60 days ago. Set `updated` to today's date.
7. Keep at least 8 upcoming events listed. If there are fewer, search wider (regional events with Bangladesh participation, webinars, international days).

## Search (SEO) rules for every story (owner request, 26 Nov 2026)
The site already outputs titles, descriptions, social cards, structured data (NewsArticle, BreadcrumbList, organisation), the sitemap, the Google News sitemap (`/news-sitemap.xml`, last two days) and IndexNow pings to Bing after each push. Writers only need to get the content fields right:
- Headline: 65 characters or fewer, with the main search words early (the place, organisation, number or topic people will search for), e.g. "Measles deaths pass 1,300 in Bangladesh". No clickbait.
- Excerpt: 120 to 155 characters. It is the snippet Google shows, so say the key fact plainly and include the main topic words.
- Slug: short, lowercase, hyphenated, keywords only (5 to 9 words). Never change a slug after publishing.
- Image `alt`: describe what the photo shows and where (e.g. "Health workers vaccinate children at a clinic in Sylhet"). Never leave it empty.
- Tags: 3 to 6 fitting sector and sub-sector tags from the NGOAB list.
- Internal links: link 2 or 3 earlier Devlens stories on the same topic inside the story text, and link the matching Jobs, Funding or Events page where it fits.
- Use the full names people search for at first mention (e.g. "Rohingya refugees in Cox's Bazar", "NGO Affairs Bureau (NGOAB)").

## Scheduled stories and leads (26-27 Nov 2026)
- A post may carry `publishAt` (ISO time, Dhaka). It stays out of the site (pages, homepage, sitemap, feeds) until the first build after that time.
- `home.json` may carry `scheduledLead` = {`from`, `slug`, `label`, `headline`, `summary`, `special`}. From the first build after `from`, the site shows it as the lead (and as the Devlens Special when `special` is true); the previous lead becomes the main "Also today" item and the old main item moves to the front of `plus`.
- The workflow `scheduled-publish.yml` rebuilds the site at 08:02 and 08:32 Dhaka when a scheduled time has just passed.
- The daily run, when it finds a `scheduledLead` whose time has passed: make it the real `lead` in home.json (and `special` if `special` is true), move the previous lead to Also today as above, delete `scheduledLead`, and remove `publishAt` from the post. Do NOT replace that lead in the same run; the run's own top new story goes into Also today. If the time has not yet passed, leave both untouched.
- 21 Dec 2026: the Devlens Special "Less aid, more need: Bangladesh's development sector in 2026" is scheduled as the lead and Devlens Special from 07:55 (owner request). Keep it as the lead for the whole of 21 December; the morning run's own top story goes into Also today.
- 27 Nov 2026: the Devlens Explainer "Bad COP, worse COP: what COP31 left Bangladesh" is scheduled as the lead and Devlens Special from 07:55 (owner request). Keep it as the lead for the whole of 27 November.

## Photos (owner rule, 26 Nov 2026)
- Every story published on the site must have a photo. Never leave `"image": null`. If the first search fails, search again with broader terms (the place, the institution's building, the sector) and use a free-licence file photo with a "File photo" credit.

## Always
- The Beta label was removed from the header and footer on 1 January 2027 (owner request). Do not add it back.
- The site date comes from the build. Push at least once a day so it stays current.
- After editing, check the built `dist/index.html` shows the new lead.

## Spotlight format (concise, from 27 Nov 2026)
- `today.headline`: one line, at most 80 characters, says what happened today.
- `today.text`: at most two sentences (about 300 characters). One fact or quote, one figure. No background paragraph.
- `today.sources`: two at most, external source first.
- Stats: mark the four strongest with `"highlight": true` and give each a `short` label (under 45 characters). Everything else sits under "more figures".
- New Devlens stories go at the front of `stories`. The first one is shown with its photo.
- Help numbers go in `links` with `tel:` URLs and appear in the orange help box. Other links appear as "Follow the campaign" pills.

## Devlens Special section (automatic)
- The newest live post in the `devlens-special` category is shown as a news card with photo. The next five appear as links under "Earlier specials".
- No home.json edit is needed. A special with a future `publishAt` stays hidden until it goes live.

## No repeats of the lead in the campaign spotlight (6 Dec 2026)
- The page code handles this automatically: on the homepage, if the spotlight `today` item or `strip` points to the lead story, the orange bar links to the campaign section instead, "Today in the campaign" shows the newest other campaign story, and the coverage list leaves the lead out.
- Better still, the daily run should give `spotlight.today` and `spotlight.strip` a different campaign item from the homepage lead when one exists.

## Announcement (`announcement`, owner request, 1 Jan 2027)
- **Taken off the homepage at the owner's request, 2 Jan 2027** (`until` set to 1 January 2027). This replaces the 10 January date below.
- A plain notice under the lead carousel (`src/components/Announcement.astro`): Devlens is fully live, thanks to readers, call for submissions. Runs 1 to 10 January 2027 and then removes itself. Scheduled runs leave it alone.

## Jobs strip and phone quick links (owner approved, 2 Jan 2027)
- `src/components/JobsToday.astro` sits under the lead carousel: jobs closing today, closing tomorrow and added in the last 7 days, then the three soonest to close. It is built from jobs.json, so scheduled runs change nothing here. It hides itself when nothing closes today or tomorrow.
- On phones the header has a row of quick links (Jobs, News, Funding, Viewpoints) in `src/layouts/Base.astro`. Keep it to four links.
- Why: in the 28 days to 1 January 2027, over half of visits from Bangladesh started on a jobs page, mostly on phones (Cloudflare Web Analytics).

## Question of the week (owner approved, 2 Jan 2027)
- **Taken off the homepage at the owner's request, 2 Jan 2027** (removed from `index.astro`, voting closed by setting `until` to 1 January 2027). Scheduled runs do not put it back or publish results. The notes below apply only if the owner asks for it again.
- `src/components/WeeklyPoll.astro` on the homepage reads `src/data/poll.json`: `id`, `question`, `options` (3 or 4), `until` (the Saturday voting closes) and `results` (the Sunday results come out). It hides after `until`.
- Votes go to `functions/api/poll.js` and the Cloudflare D1 database `devlens-poll` (binding `POLL_DB`, table `votes`: poll, option, day). Nothing personal is stored. Count with: `SELECT option, COUNT(*) FROM votes WHERE poll = '<id>' GROUP BY option`.
- Never change `options` or reuse an `id` while a poll is open. Results are hidden during voting.
- Call it a reader poll, never a survey, and always give the number of votes. Under 30 votes, give the count and no percentages. No questions on parties, religion or personal hardship.
- Scheduled runs do not write new questions: the owner approves each one.

## Jobs page order (owner approved, 2 Jan 2027)
- Order: header, new jobs (open, first five on phones), closing in 7 days, internships, location filter, sectors, top employers, email sign-up. Single job pages carry an email sign-up box after the advert button.

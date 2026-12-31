# Devlens writing standard

> **Scheduled runs (from 18 Dec 2026):** read `claude/daily-run-card.md` first and follow it. This file is reference only: open it just for the section the card names. Do not read it in full at the start of a run.

Devlens covers Bangladesh's development and NGO sector for people who work in it: NGO staff, donors, researchers, officials and journalists.

## Choosing stories
- Only content published in the previous 36 hours.
- Rank by relevance to development and NGOs: aid and funding, NGO operations and safety, health, education, labour, migration, gender, social protection, climate and disaster, Rohingya response, governance and rights, official data and research.
- Party politics, crime and business news only when there is a clear development angle.
- Skip anything already on the site (search `src/data/posts/` by topic and key figures).
- Coverage gaps readers search for (Google Trends, Bangladesh, past 12 months, checked 9 December 2026, education = 100): education first (100, the most-searched sector, but only 14 Devlens sector stories: primary and secondary schooling, dropouts, learning results, TVET, stipends, school meals), then health (77), floods (13), the Sundarbans and other ecologically critical areas (10), mental health (7, still no Devlens stories), digital Bangladesh (6), disability (5), climate change (5), local government (4), cyclones (3), the Rohingya response (3), human rights (3), poverty (3), food safety (2), air pollution (1.5) and food security (1.4). When a qualifying story on one of these appears, prefer it over another story on a topic we already cover heavily.
- Each run needs at least one story from Bangla media and at least two from sources other than The Daily Star and The Business Standard.

## Development-sector filter (owner feedback, 17 Dec 2026: "Devlens is not a regular newspaper")
The 17 Dec selection (cold wave temperatures, bank green-lending figures, a prisons release, a business letter on arrests) read like a general newspaper. Every run now applies these rules before writing anything.

### 1. The audience test (every candidate, written down in the run notes)
Write one line per candidate: "Who in the sector uses this, and for what?" (e.g. "NGOs running WASH in Khulna: new UNICEF tender and DPHE targets"). If the answer is vague ("everyone", "the public", "background"), drop the story. A story qualifies when its core is one of:
- **Money:** aid commitments, grants, loans, ADP/ECNEC approvals, budget lines for social sectors, funding cuts, calls for proposals.
- **Programmes:** a project approved, launched, extended, evaluated or closed; who it serves, where, with how much, run by whom (government, NGO, UN).
- **Policy and regulation that touches NGOs or target groups:** NGO Affairs Bureau rules and approvals, FD forms, foreign-donation rules, laws and circulars on social protection, health, education, labour, migration, gender, disability, climate.
- **Evidence:** a new study, survey, evaluation, official dataset or report launch (BBS, DGHS, BIDS, CPD, SANEM, BIGD, PPRC, icddr,b, UN agencies, NGOs), with its numbers.
- **Sector operations:** humanitarian response and access (Rohingya camps, floods, cyclones), NGO staffing, safety and civic space, aid pipeline gaps.
Weather, crime, courts, party politics, banking and business news qualify only when the programme, policy or evidence angle IS the story (e.g. "WFP cuts rations as pipeline gap hits $X"), not when a "Why it matters" paragraph bolts one on. A temperature reading, a market figure or a protest count on its own is not a Devlens story.

### 2. Research order: primary development sources first, newspapers second
Scan these BEFORE the newspapers, and aim for at least half of each run's stories to start from one of them (a donor, UN agency, NGO, research institute, or a government programme or data release). Newspapers then supply second sources and stories the primary sources missed. Status from a cloud run on 17 Dec 2026 (curl, plain user agent):
- **Work:** ERD (erd.gov.bd: loan and grant signings), Planning Division (plandiv.gov.bd: ECNEC approvals), World Bank Bangladesh news (worldbank.org/en/news/all?countrycode_exact=BD), ADB documents and news pages (adb.org, individual pages), WFP, UNFPA and WHO Bangladesh pages, JICA Bangladesh, EU Delegation (eeas.europa.eu/delegations/bangladesh_en), British High Commission (gov.uk), CPD, SANEM, BIGD, icddr,b news, Manusher Jonno Foundation, ASK, PKSF, Bangladesh Bank homepage, The Daily Star NGO tag (thedailystar.net/tags/ngo), UNDP procurement notices and UNGM (for funding stories).
- **Working paths found 17 Dec afternoon:** UNICEF Bangladesh https://www.unicef.org/bangladesh/en/media-centre (old /press-releases is 404); UN Bangladesh https://bangladesh.un.org/en/press-centre/press-releases and /en/stories; ERD /pages/news/ and /pages/press-releases; Planning Division /pages/news/ and /pages/notices (item dates are the first 8 hex digits of the item ID); ADB https://www.adb.org/where-we-work/bangladesh ("What's New"); ILO, FAO, ISCG, DGHS, MoWCA and Expatriates' Welfare ministry sites; Prothom Alo search API for Bangla keyword search. The World Bank projects API is stale (latest approval 2024): use the World Bank news API instead.
- **Failed on 17 Dec (try again, note the result in the run log):** also US and Japan embassies, Swiss EDA, Norway, UN Women, IFAD, OHCHR (403); PID, KOICA, RRRC, WEWB, Oxfam, NGO Forum (no connection); Bonik Barta (bot challenge on 17 Dec afternoon); NGO Affairs Bureau (no connection), BBS (no connection), UNDP Bangladesh site (403), IOM and UNHCR (403), BIDS (406), ReliefWeb and HDX (202 empty), The New Humanitarian and Devex (403), UN Bangladesh and UNICEF Bangladesh press pages (404 at the old paths: find the current paths and record them here).
- **The Climate Watch (added by the owner, 20 Dec 2026): check every daily run.** Bangladesh climate, environment, climate finance, loss and damage, migration and local disaster news. RSS feed https://theclimatewatch.com/feed/ (loads with a plain browser user agent; checked 20 Dec 2026); site https://theclimatewatch.com/. Treat it as a newspaper source: use the stories that pass the audience test, check figures against the primary source where one exists, write in our own words, use no copied text or photos, and name the outlet only in the Sources list.
- Also check press releases from the major NGOs and networks (BRAC, Save the Children, Plan, CARE, ActionAid, WaterAid, Oxfam, World Vision, Friendship, Concern, NGO Forum for Public Health, FNB/ADAB, Shujan/TIB) and event announcements (dialogues, launches, consultations) for the next day's stories.

- **Official documents (owner rule, 22 Dec 2026): check every daily run, 7 days back.** `python3 scripts/official-docs.py` reads the Bangladesh Gazette (dpp.gov.bd), the World Bank documents archive (search.worldbank.org/api/v3/wds) and WHO global news. How to judge each item: `daily-run-card.md`, section 2.

### 3. How to scan newspapers for development stories
Use the development sections and tags, and search the last 36 hours for sector words rather than reading the front page: NGO, programme, project, donor, grant, ECNEC, ERD, ADP, study, survey, report, launch, dialogue, consultation, evaluation, beneficiaries, safety net, allowance, stipend, UN agency and donor names (World Bank, ADB, JICA, EU, FCDO, USAID, KOICA, AIIB), and in Bangla প্রকল্প, এনজিও, গবেষণা, জরিপ, প্রতিবেদন, অনুদান, ঋণচুক্তি, উপকারভোগী, ভাতা, উপবৃত্তি.

### 4. Lead and headline choice
- Lead priority: (1) new money or programme decisions affecting NGOs or large numbers of people, (2) new evidence (study, survey, official data), (3) NGO operating environment and civic space, (4) humanitarian response. A rights report qualifies when it reports a system failure with programme implications, framed that way.
- Headlines lead with the programme, money, people served or the finding, and name the institution, e.g. (pattern only) "[Agency] and [ministry] to bring piped water to [N] people in [district]", not "Water crisis worsens in [district]".
- When a run cannot find 6 stories that pass the audience test, publish fewer. Do not fill the count with general news; say in the run log how many candidates failed the test.

### 5. Quality check before publishing (run log)
List each published story with its audience line and its starting source type (primary development source or newspaper). Count how many started from a primary source.

## Fact checking
- Read the original article (and the original report or press release when it is online) for every story.
- Check names, titles, dates, figures, quotations and who said what.
- Attribute every claim to the person or primary source it comes from: "the board chairman said", "DGHS figures show", "according to the BIDS study".
- Do not name the newspaper, TV channel or news site that carried the report in the story text (owner rule, 15 Dec 2026). No "Prothom Alo reported", "bdnews24.com reported", "told The Daily Star" or "according to a report in ...". News outlets go only in the `Sources` list at the end, in the present style. Primary sources (ministries, agencies, studies, NGOs, officials) are still named in the text.
- If a claim comes from one side only (a statement, a protest group, an allegation), say so, and say if Devlens could not verify it.
- If sources disagree on a figure, use the primary source (official, the speaker on record) and say which you used.
- Leave out anything that cannot be verified.
- When a published story turns out to be wrong, correct it in place, add a "Correction" section saying what changed, and update the homepage text if it repeats the error.

## Style
- Plain English, short sentences, active voice. No jargon, hype or opinion in news.
- First paragraph: who, what, when (day and date, e.g. "on Tuesday (24 November)"), source.
- Money: "Tk 15,700", "Tk 3.32 crore", "Tk 6 lakh", "$60 million", "CAD 45 million". Percentages: "44%".
- Dates: "24 November 2026". Use British spelling.
- Give people's full name and role on first mention.
- Bangla sources: translate headlines into English in the source list and mark "(Bangla)".

## News story structure (300 to 500 words)
1. Three to six paragraphs of facts, with attribution.
2. `Why it matters`: what it means for NGOs, communities and programmes.
3. `What to watch`: next decisions, dates or data.
4. `Sources`: list of links, "Outlet: Headline, D Month YYYY".

### Make every story Devlens's own (search indexing)
Google is not indexing stories that read as a rewrite of one newspaper report (December 2026: 113 of 240 stories had a single source). Every news story must have:
- At least two sources. Where a primary source exists (ministry or agency notice, press release, report, donor project page, official data), find it, link it, and use it for the key figures. A second newspaper alone is not enough when the primary source is online.
- A `Why it matters` section with something the source story does not say: a figure from an earlier Devlens story or official data, a comparison with last year, or who in the sector is affected and how.
- One or two links in the body to related earlier Devlens stories (`/YYYY/MM/DD/slug/`), where they exist.
- Wording, structure and headline of our own. Do not follow the source story paragraph by paragraph.
If a story cannot meet this, fold it into a related story or the morning brief instead of publishing it alone.

### What Google indexes (AdSense review, 15 Dec 2026)
AdSense turned the site down for "low value content". `isThin()` in `src/lib/data.js` now keeps these pages readable but out of search, the sitemaps and ads:
- News stories with fewer than two outside sources (links to devlensbd.org, Wikimedia and Wikipedia do not count). Meeting the two-source rule above is what gets a story indexed.
- "Devlens pick" summaries of another outlet's column (`"pick": true`). Never use the outlet's own photo on a pick.
- Press releases (`releasedBy`).
- Tracker items and anything under 300 words, research notes and analysis included (raised from 250 on 22 Dec 2026).
Analysis, Devlens Specials, Research Summaries and signed Viewpoints written for Devlens stay indexed. A story from Devlens's own reporting that has no outside links can be indexed with `"indexed": true`.
Bylines: news stories show "By the Devlens news desk". Add `"editor": {"name": "...", "slug": "profile-page-slug"}` only when that person actually edited the story; never add a name to a story they did not work on.

## Analysis and Research Summary (800 to 1,200 words, morning run)
- Title starts "Devlens Analysis:" or "Devlens Research Summary:", category `analysis`.
- Research Summary sections: intro, The source, Where things stand (if useful), Finding 1..n, What it means for the development sector, Limits of the evidence, The bottom line, Sources.
- Say plainly when Devlens relied on press reports and has not seen the full document.

## Viewpoints (signed opinion, added 9 Dec 2026)
- Opinion pieces from outside writers go in category `viewpoints` only (page: /category/viewpoints/, also in the footer). Never add `news` or `analysis`; the daily runs never write Viewpoints themselves and never make one the homepage lead.
- Add `"author": {"name": "...", "role": "...", "organisation": "..."}` after `tags`. The article page then shows "By <name>, <role>, <organisation> · Viewpoint", marks it `OpinionNewsArticle` with the writer as a Person, and adds a note that the views are the writer's own.
- Keep the writer's argument and wording. Edit only for house style (British spelling, "44%", headings, no em dashes), clarity and typos. No dateline, no `Why it matters` or `What to watch`.
- No sources (owner rule, 9 Dec 2026): do not add source links, a `Sources` section or outside fact-checking. Review the piece against the editorial standard (accuracy of names and titles as given, tone, no defamation or hate, house style) and publish it in the writer's words.
- Stories the owner supplies from Devlens's own reporting (owner rule, 9 Dec 2026): publish as given after a house-style edit; no outside source check or outside-media `Sources` list is needed.
- Optional `author.url` (the writer's LinkedIn or profile page): links the writer's name in the byline and the "About the writer" box (added 18 Dec 2026).
- Put the writer line in `author.bio` ("<name> is <role> of <organisation>.", plus any declared interest); the page shows it in an "About the writer" box. Do not repeat it in `content`.
- Writer photo (only one the writer or owner supplied): a square headshot in `author.photo` (shown round in the byline and writer box) and a 1280x720 crop as `image` with credit "Courtesy of <name>" (used on the homepage, the Viewpoints page and link previews; the article page does not show it as a hero). Strip EXIF when saving.
- Viewpoints page layout (redesigned at the owner's request, 29 Dec 2026): newest piece as a feature, earlier ones as cards showing `image`, `excerpt` and the writer. Give every Viewpoint a 16:9 `image` and an excerpt of about 165 characters or fewer so the card shows it in full. Writers without `author.photo` show initials.
- The homepage no longer has a Viewpoints section (removed at the owner's request, 15 Dec 2026); Viewpoints appear on /category/viewpoints/ and in the menus. Do not add it back unless the owner asks. Each Viewpoint should have at least one representative photo or Devlens graphic in the body as well as the writer photo.

## JSON (src/data/posts/<slug>.json)
Fields, in this order: `slug`, `date`, `modified`, `title`, `seoTitle` (only when needed), `excerpt`, `categories`, `tags`, `image`, `content`.
- `slug`: lowercase, hyphens, descriptive, includes key figures. Never reuse a slug.
- `date`/`modified`: `YYYY-MM-DDTHH:MM:00`, Dhaka time.
- `seoTitle`: add it when `title` is longer than 60 characters. A short search title of 60 characters or fewer, used only in the browser tab and Google results; the page and social posts keep `title`. Keep the key fact, figure and place, and the source if it carries the story ("..., UNHCR"). Drop the "Devlens Analysis:" or "Devlens Research Summary:" prefix. Plain words, no em dashes, no clickbait, and nothing the story does not say.
- `excerpt`: one or two sentences, under about 200 characters.
- `categories`: from `src/data/categories.json` (usually `news`; `analysis`; add `data` for data stories).
- `tags`: NGOAB sectors and sub-sectors from `src/data/tags.json`, plus `national` or a place tag. Never invent a tag.
  - Always add the parent sector tag with a sub-sector tag. Devlens sub-sectors added in December 2026: `governance` (Public Order and Safety; corruption, TIB, rights to information), `disease-outbreaks` (Health; dengue, measles, HIV, cholera), `mental-health` (Health), `eco-tourism` (Environmental Conservation), `digital-development` (Innovation; cyber law, AI, digital safety), `indigenous-peoples` (Social Protection; CHT and plains Adivasi), `humanitarian-rohingya-response` (Disaster Management). Disability stories use `persons-with-special-needs-pwsn-persons-with-disabilities-pwd` with `social-protection`.
  - New sub-sectors added 9 December 2026 (owner and adviser request; each sits under the parent shown, so always add that parent tag too): Environmental Conservation: `ecologically-critical-areas` (ECAs under the Environment Conservation Act 1995), `biodiversity-wildlife`, `rivers-wetlands`, `air-pollution`, `plastic-chemical-pollution`. Food Assistance: `food-safety` (adulteration, BFSA; food security stays `food-security`). Climate Change: `climate-finance`, `loss-and-damage`, `climate-displacement`. Disaster Management: `anticipatory-action`, `extreme-heat`. Health: `maternal-newborn-child-health`, `non-communicable-diseases`, `antimicrobial-resistance`. Education: `secondary-education`, `early-childhood-development`. Social Protection: `social-safety-nets`, `child-marriage`, `child-labour`, `older-persons`. Poverty Reduction: `financial-inclusion-microfinance`, `urban-poverty`. WASH: `arsenic-salinity`. Public Order and Safety: `local-government`, `civic-space-ngo-regulation`.
  - Coverage the adviser asked for: development news and Viewpoints on Ecologically Critical Areas, and food security and food safety. Prefer qualifying stories on these, and on the new sub-sectors with no stories yet (air pollution, plastic, biodiversity, food safety, extreme heat, older persons, early childhood), when choosing between stories.
  - Sector story counts on /sectors/ are now worked out from the tags at build time. The "(n)" numbers in `sectors.json` no longer need updating.
- `content`: HTML using `<p class="wp-block-paragraph">`, `<h3 class="wp-block-heading">`, `<ul class="wp-block-list">`. Links to outside sources use `target="_blank" rel="noopener"`. Internal links use `/YYYY/MM/DD/slug/`.
- `image`: see `devlens-needs-images.md`; `null` if no image yet.

## Story openings
- Start the body with the dateline paragraph (e.g. "DHAKA, 27 November 2026: ..."). Do not add a "DEVLENS ANALYSIS/EXPLAINER/SPECIAL · topic · date · byline" line or an italic summary at the top: the page already shows the categories, date, byline and excerpt above the story.
- Optional `byline` (e.g. "Devlens Editorial Team") on a post replaces "Devlens news desk" in the byline. Use it only when the owner asks (added 31 Dec 2026 for People of the Year).
- Credit stories to "Devlens Bangladesh". Devlens now has an editorial team (listed on the About page), but bylines stay "Devlens Bangladesh" unless the owner says otherwise.

## Content quality rules (AdSense "low value content", 8 December 2026)
Google AdSense turned the site down because most stories were short rewrites of other outlets. Every run follows these rules until the owner says otherwise.
- **No daily-count stories.** Do not publish a new story just because DGHS reported the day's dengue or measles numbers. Instead add the figures to `/outbreak-tracker/`: edit the lists in the generator (`measles`, `mcases`, `ddeaths`, the headline figures and the "Last updated" line), keeping each row's source, then rebuild `src/data/pages/outbreak-tracker.json`. The generator is `scripts/outbreak-tracker.py` (run `python3 scripts/outbreak-tracker.py`). Write a story only when there is something new beyond the count (a new study, a policy change, a record, a new place hit).
- **Minimum length 300 words for news.** Stories under 300 words are automatically kept out of Google and get no ad (`isThin` in `src/lib/data.js`), so a short story is wasted work.
- **Fewer, deeper stories.** Aim for at most 4 to 6 news stories a day. Prefer one well-built story that brings several reports together, with Devlens's own context, numbers compared over time, and what it means for NGOs, over several short rewrites.
- **At least two original pieces a week:** a Devlens Analysis, an Explainer, a data story that compares figures over time, or a Devlens Special. Mark them with the `analysis`, `data` or `devlens-special` category.
- **Add value in every story:** a "Why it matters" section that is specific to Bangladesh's development sector, a comparison with an earlier figure or another district, and links to related Devlens stories. Never copy sentences from the source outlet.
- If a daily-count story is published anyway, add `"tracker": "outbreak-tracker"` to its JSON so it stays out of search and links to the tracker.

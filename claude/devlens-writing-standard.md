# Devlens writing standard

Devlens covers Bangladesh's development and NGO sector for people who work in it: NGO staff, donors, researchers, officials and journalists.

## Choosing stories
- Only content published in the previous 36 hours.
- Rank by relevance to development and NGOs: aid and funding, NGO operations and safety, health, education, labour, migration, gender, social protection, climate and disaster, Rohingya response, governance and rights, official data and research.
- Party politics, crime and business news only when there is a clear development angle.
- Skip anything already on the site (search `src/data/posts/` by topic and key figures).
- Coverage gaps readers search for (Google Trends, Bangladesh, past 12 months, checked 9 December 2026, education = 100): education first (100, the most-searched sector, but only 14 Devlens sector stories: primary and secondary schooling, dropouts, learning results, TVET, stipends, school meals), then health (77), floods (13), the Sundarbans and other ecologically critical areas (10), mental health (7, still no Devlens stories), digital Bangladesh (6), disability (5), climate change (5), local government (4), cyclones (3), the Rohingya response (3), human rights (3), poverty (3), food safety (2), air pollution (1.5) and food security (1.4). When a qualifying story on one of these appears, prefer it over another story on a topic we already cover heavily.
- Each run needs at least one story from Bangla media and at least two from sources other than The Daily Star and The Business Standard.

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
- Tracker items and anything under 250 words.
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
- Put the writer line in `author.bio` ("<name> is <role> of <organisation>.", plus any declared interest); the page shows it in an "About the writer" box. Do not repeat it in `content`.
- Writer photo (only one the writer or owner supplied): a square headshot in `author.photo` (shown round in the byline and writer box) and a 1280x720 crop as `image` with credit "Courtesy of <name>" (used on the homepage, the Viewpoints page and link previews; the article page does not show it as a hero). Strip EXIF when saving.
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
- Credit stories to "Devlens Bangladesh". Devlens now has an editorial team (listed on the About page), but bylines stay "Devlens Bangladesh" unless the owner says otherwise.

## Content quality rules (AdSense "low value content", 8 December 2026)
Google AdSense turned the site down because most stories were short rewrites of other outlets. Every run follows these rules until the owner says otherwise.
- **No daily-count stories.** Do not publish a new story just because DGHS reported the day's dengue or measles numbers. Instead add the figures to `/outbreak-tracker/`: edit the lists in the generator (`measles`, `mcases`, `ddeaths`, the headline figures and the "Last updated" line), keeping each row's source, then rebuild `src/data/pages/outbreak-tracker.json`. The generator is `scripts/outbreak-tracker.py` (run `python3 scripts/outbreak-tracker.py`). Write a story only when there is something new beyond the count (a new study, a policy change, a record, a new place hit).
- **Minimum length 300 words for news.** Stories under 250 words are automatically kept out of Google and get no ad (`isThin` in `src/lib/data.js`), so a short story is wasted work.
- **Fewer, deeper stories.** Aim for at most 4 to 6 news stories a day. Prefer one well-built story that brings several reports together, with Devlens's own context, numbers compared over time, and what it means for NGOs, over several short rewrites.
- **At least two original pieces a week:** a Devlens Analysis, an Explainer, a data story that compares figures over time, or a Devlens Special. Mark them with the `analysis`, `data` or `devlens-special` category.
- **Add value in every story:** a "Why it matters" section that is specific to Bangladesh's development sector, a comparison with an earlier figure or another district, and links to related Devlens stories. Never copy sentences from the source outlet.
- If a daily-count story is published anyway, add `"tracker": "outbreak-tracker"` to its JSON so it stays out of search and links to the tracker.

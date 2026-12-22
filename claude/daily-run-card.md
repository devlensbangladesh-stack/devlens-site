# Devlens daily run card

The only file a scheduled run must read. It condenses the rule files in `claude/`. Open a full rule file only for the step that needs it, and only the named section (shown in brackets). If this card and a rule file disagree, the rule file wins; then fix this card.

## 0. Gate
- Webhook fire, or Dhaka time outside 05:00-11:00: reply "Skipped: not a scheduled run" and stop. Write nothing.
- Today already PUBLISHED in the run log: top-up only (new items since then, no analysis).

## 1. Start (5 min)
- add_repo (push), `git fetch origin main`, work on `origin/main`. `git am` any `*.patch` in `claude/pending/` (leave other files there alone).
- Append one line to `claude/devlens-run-log.md`: `- D Mon YYYY, HH:MM Dhaka, daily run, started`.
- Read only the last 5 lines of the run log and `git log --oneline -10`.

## 2. Research: development sector only (owner rule, 17 Dec 2026)
Devlens is for NGO staff, donors, researchers and officials, not a general newspaper. Window: last 36 hours.
- **Audience test:** for every candidate, write one line: "Who in the sector uses this, and for what?" Keep only money (aid, loans, grants, ECNEC/ADP, funding cuts), programmes (approved, launched, evaluated), policy touching NGOs or target groups, new evidence (study, survey, official data), or sector operations (humanitarian response, NGO safety, civic space). Weather, crime, courts, politics, banking and business only when the programme or policy IS the story.
- **Order:** primary sources first, then newspapers by keyword. Working sources and paths: `devlens-writing-standard.md` [Development-sector filter, section 2].
- **Newspapers that load:** Daily Star, TBS, bdnews24 (EN and Bangla), Prothom Alo (EN and Bangla, search API), UNB, FE, Daily Waadaa, Dhaka Post RSS. Search by sector keywords, not front pages.
- Skip anything already on the site: `grep -ril "<key figure or name>" src/data/posts`.
- Fewer is fine. Do not pad with general news.

## 3. Output targets
- News: 4-6 stories, 350-500 words each. At least 1 from Bangla media, at least 2 not from Daily Star or TBS, at least half starting from a primary source.
- Analysis or Research Summary (800-1,200 words, category `analysis`): only when a new report or dataset qualifies. At least 2 a week.
- Jobs: up to 10 (`devlens-job-sources.md` [Source priority, Schema]). Funding: UNDP procurement notices and UNGM every run; the full source list on Mondays (`publish-workflow.md` [Funding page]). Events: add only those found while researching; full events check on Mondays (`homepage-rules.md` [Events page]).

## 4. Writing (full rules: `devlens-writing-standard.md`)
- JSON at `src/data/posts/<slug>.json`, indent 1, fields in this order: slug, date, modified, title, seoTitle (only if title > 60 chars), excerpt, categories, tags, image, content. Copy the format of a recent post.
- Headline 65 characters or fewer, naming the institution and the money, programme or finding. Excerpt 120-155 characters. Slug of 5-9 keywords.
- Body starts "DHAKA, 17 December 2026: ...", with the day and date of the event ("on Tuesday (15 December)"). Check the weekday with `date -d`.
- Sections: facts with attribution, `Why it matters` (adds a figure or comparison the source lacks), `What to watch`, `Sources` ("Outlet: Headline, D Month YYYY"; Bangla headlines translated and marked (Bangla)).
- Never name a news outlet in the body. Primary sources (ministries, agencies, NGOs, studies) are named.
- At least 2 outside sources. Link the primary source when it is online. Link 1-3 earlier Devlens stories (`/YYYY/MM/DD/slug/`).
- Tags: 3-6 from `src/data/tags.json`, parent sector included, plus `national` or a place tag.
- British spelling, "Tk 1,200 crore", "44%", no em dashes, own wording. Verify every name, figure, date and quote. Drop what cannot be verified, and say which source you used when sources disagree.

## 5. Photos (every story, lead first)
- Search: `gh api -X POST repos/devlensbangladesh-stack/devlens-site/actions/workflows/photos.yml/dispatches -f ref=main -f 'inputs[queries]={"k1":"terms",...}'`. About 2 minutes later, `git fetch origin photo-candidates` and read `<key>.json` and the `<key>.jpg` contact sheet.
- Free licence only (PD, CC0, CC BY, CC BY-SA; no NC or ND), landscape. No identifiable politicians, party posters, children or victims. Never reuse a photo: grep the file name in `src/data` and `photo-queue.json`.
- Append to `photo-queue.json` (slug, `Special:FilePath/<File>?width=1920` url, new `/media/YYYY/MM/photo-...jpg` path, alt, credit "File photo: Author / Wikimedia Commons, Licence", creditUrl, focusY). Then run `python3 scripts/fetch-photos.py` and look at the saved files.
- For every new photo, add its subject point to `src/data/photo-focus.json`: `"/media/YYYY/MM/photo-...jpg": [x, y]`, each 0 to 1 from the photo's top left (0.5, 0.5 is the centre). Point at the main person's face and upper body, or the main building or sign. The social card centres that point in the round frame (owner's instruction, 22 Dec 2026). The card shows about half the photo's width, so prefer photos with one clear subject.

## 6. Homepage (`src/data/home.json`, indent 2)
- New lead: the top story by audience test (new money or programme decision, then new evidence, then NGO operating environment, then humanitarian response). It must have a photo.
- The analysis (if any) becomes the `alsoToday` main item. The previous lead and previous main item go to the front of `plus`, after the new stories. No duplicates. The first 3 items of `plus` must have photos.
- Optional key number (official or named-institute figure) goes at the front of `numbers`. Homepage research and figure counts update by themselves; leave `pills.keyNumbers` and `pills.newReports` alone. Keep `funding` and `pills.fundingOpen` in step with the funding page.

## 7. Build and publish
- `npm ci` if `node_modules` is missing. `node scripts/archive-closed-jobs.mjs`. Validate the JSON. `npm run build`, then `grep` the lead headline in `dist/index.html`.
- `git push origin HEAD:main`. If rejected: `auto/YYYY-MM-DD-daily`. If that fails: format-patch to `claude/pending/`. Record exact errors.
- Wait about 3 minutes, then check that https://devlensbd.org shows the lead and a new story URL returns 200.

## 8. Finish
- One run-log line, 600 characters or fewer: commit, lead, number of stories, analysis title, jobs added/archived, funding change, live check, sources that failed. Keep 60 lines.
- One PushNotification (summary in `<routine_summary>` tags) only when something was published or failed. No social media, no email.

## Saving limit
- Use at most 2 subagents: one for research candidates, one for jobs plus funding. Write stories in the main session.
- Do not reread full rule files. Never print whole JSON files: use `python3 -c` to show only the fields you need.
- Check a source once. If it is blocked (403, 202 empty, bot challenge), note it and move on; never retry in a loop.

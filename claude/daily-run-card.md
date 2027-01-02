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
Devlens is for NGO staff, donors, researchers and officials, not a general newspaper. Window: last 36 hours for news, last 7 days for official documents and reports.
- **Official documents first, every run (owner rule, 22 Dec 2026, after three were missed):** run `python3 scripts/official-docs.py` before any other research. It lists 7 days of Bangladesh Gazette notices, World Bank documents on Bangladesh and WHO global news, and marks what is already on the site.
  - Judge every "NEW" line. Gazette: policies, laws and rules on social welfare, disability, health, education, labour and wages, women and children, migration, climate, disasters, land, local government or NGOs. A bare SRO number says nothing about its subject: open the PDF when the ministry is relevant. The PDF text layer is garbled, so turn pages into images (`pdftoppm`) and read those.
  - World Bank: evaluation reviews, completion reports, studies and learning notes qualify. Read the full text, not only the detail page, which is often empty.
  - WHO and other UN agencies' global reports (UNICEF, UNDP, UNFPA, ILO, FAO, WFP, UNHCR, IOM, UN Women; search the web for launches in the last 7 days): download the full report and search it for "Bangladesh" and "South-East Asia" or "South Asia". Never drop a report because its press release does not mention Bangladesh.
  - A qualifying document gets a story, or at least a Research & Evidence row if it is a report. If the run is full, add it to "Open leads" below; delete a lead once it is published or rejected.
  - This step also holds the owner's daily World Bank reports check (merged here 18 Dec 2026): open https://www.worldbank.org/ext/en/research-publications and add new World Bank Group reports on Bangladesh or South Asia to `src/data/pages/research-evidence.json` (newest first; update "Last updated").
  - The scheduled task's own text says "last 36h only". The owner set the 7-day look-back for official documents later (22 Dec 2026), so the 36 hours apply to news only.
  - Any "FAILED" source goes in the run log. Never record it as "nothing new".
- **Open leads (updated 2 Jan 2027):** 15 lakh Corbevax Covid-19 doses, about Tk 40 crore, expiring this month unused (Prothom Alo 1 Jan, unnamed EPI and NITAG sources; needs Gavi, UNICEF or health ministry confirmation); full December remittance total and whether Sonali and Krishi Bank data is included (Bangladesh Bank, early January); families actually paid in the 2 Jan Family Card launch; Gazette site dpp.gov.bd: the monthly pages for December and January loaded on 1 Jan but listed no notices (script FAILED), so recheck 25 Dec onward (still FAILED in the weekly Research & Evidence run on 2 Jan; the site's search form also returned no result for any date range); UNHCR release behind the 820 sea deaths figure (30 Dec; same number as the Mixed Migration Review gave for January to June, unhcr.org 403); any Bangladesh Bank circular on NGO linkage in farm credit (governor’s remark 31 Dec); ERD July to November report PDF (check the 1 Jan lead against it); BER/BNTTP study on cigarettes sold above the printed price, Tk 5,511 crore (The Business Standard 31 Dec, not used: tobacco tax story ran on 31 Dec); BBS Elderly Population Survey 2025 (30 Dec; full report not opened, bbs.gov.bd unreachable: check the 31 Dec Research Summary against it, above all what the "56% still working" figure is a share of); Gazette 63812_53641.pdf (30 Dec, read: health ministry rebuilds the nine-member technical sub-committee on medicine prices, with the Consumers Association and the drug industry body as members; possible story if prices move); People in Need Calculation and Targeting Guidance (CARE and UN Resident Coordinator, ReliefWeb 22 Dec, full text not read); BBS Population Projection of Bangladesh 2022–2072 (29 Dec; full report not opened, bbs.gov.bd unreachable: check the 30 Dec Research Summary against it); Gazette SRO 453 (27 Dec, read: adds the Iodised Salt Act 2021 and the BSCIC Act 2023 to the Mobile Court Act schedule; possible food safety story, 63766_22989.pdf); Tk 470.09 crore e-health card pilot in six districts, returned by ECNEC on 8 Dec to seek foreign loans (The Business Standard 27 Dec); the ten NGOs and project proposal behind the Tk 2,500 crore eye care project; Gazette SRO 442 and 443 (income tax, 17 Dec, 63710_38515.pdf and 63712_89033.pdf, not yet opened); BBS Land Ownership and Secure Tenure Rights Survey 2026 (28 Dec; full report not opened, bbs.gov.bd unreachable: check the 29 Dec Research Summary against it); IOM DTM survey of 3,012 returnees from Libya (22 Dec, dtm.iom.int/reports/bangladesh-migration-journeys-and-return-experiences-bangladeshi-returnees-libya-insights; page loads through WebFetch but the PDF download is refused, findings not on the page); ADB Nonperforming Loans Watch in Asia 2026, Bangladesh NPL ratio 32.8% in June 2026 (18 Dec, adb.org/publications/nonperforming-loans-watch-asia-2026); Gazette SRO 444, reduced income tax rates for individual fish, poultry and livestock farmers (17 Dec, dpp.gov.bd/upload_file/gazettes/63711_98381.pdf); choice of the 100 One Health upazilas (World Bank P512376); any NGO provisions in the Public Procurement Rules 2026 (gazette 63756_43241.pdf, 343 pages); UNHCR/ISCG assessment of the 24 Dec camp fires; SME-SRISTEE programme, 128,000 jobs in four years, ages 22-45, priority for people with disabilities, transgender people and returnee migrants (Daily Star 25 Dec, needs the SME Foundation notice); Tk 43.63 crore native cattle breeds project, 40 upazilas (Prothom Alo 25 Dec, not yet approved); subsidy spending already Tk 64,900 crore against Tk 60,500 crore for the year (Financial Express 25 Dec); Primary Education Directorate proposal for a separate primary education cadre (letter of 24 Dec, Prothom Alo Bangla 26 Dec, needs a second source); BEST project refund and new closing date (World Bank P172817); Sandwip hilsa-ban rice: 757 of 2,077 fishers unaccounted for in six unions, UNO denies irregularity (Prothom Alo Bangla 27 Dec, needs a second source); PKSF 1.03 million twin-pit toilets (pksf.org.bd, 24 Dec; overlaps the 24 Dec rural WASH story); remittances down 24.7% on 1-26 December (Financial Express 27 Dec, needs Bangladesh Bank data).
- **Audience test:** for every candidate, write one line: "Who in the sector uses this, and for what?" Keep only money (aid, loans, grants, ECNEC/ADP, funding cuts), programmes (approved, launched, evaluated), policy touching NGOs or target groups, new evidence (study, survey, official data), or sector operations (humanitarian response, NGO safety, civic space). Weather, crime, courts, politics, banking and business only when the programme or policy IS the story.
- **Order:** primary sources first, then newspapers by keyword. Working sources and paths: `devlens-writing-standard.md` [Development-sector filter, section 2].
- **Newspapers that load:** Daily Star, TBS, bdnews24 (EN and Bangla), Prothom Alo (EN and Bangla, search API), UNB, FE, Daily Waadaa, Dhaka Post RSS. Search by sector keywords, not front pages.
- Skip anything already on the site: `grep -ril "<key figure or name>" src/data/posts`.
- Fewer is fine. Do not pad with general news.

## 3. Output targets
- News: 4-6 stories, 350-500 words each. At least 1 from Bangla media, at least 2 not from Daily Star or TBS, at least half starting from a primary source.
- Analysis or Research Summary (800-1,200 words, category `analysis`): only when a new report or dataset qualifies. At least 2 a week.
- Jobs: up to 10 (`devlens-job-sources.md` [Check on every run, Source priority, Schema]). Funding: UNDP procurement notices, UNGM and the BRAC e-Tender portal (tender.brac.net) every run; the full source list on Mondays (`publish-workflow.md` [Funding page]). Events: add only those found while researching; full events check on Mondays (`homepage-rules.md` [Events page]).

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
- One run-log line, 600 characters or fewer: official documents checked (new, used, failed sources), commit, lead, number of stories, analysis title, jobs added/archived, funding change, live check, sources that failed. Keep 60 lines.
- One PushNotification (summary in `<routine_summary>` tags) only when something was published or failed. No social media, no email.

## Saving limit
- Use at most 2 subagents: one for research candidates, one for jobs plus funding. Write stories in the main session.
- Do not reread full rule files. Never print whole JSON files: use `python3 -c` to show only the fields you need.
- Check a source once. If it is blocked (403, 202 empty, bot challenge), note it and move on; never retry in a loop.

# Publish workflow

> **Scheduled runs (from 18 Dec 2026):** read `claude/daily-run-card.md` first and follow it. This file is reference only: open it just for the section the card names. Do not read it in full at the start of a run.

Repository `devlensbangladesh-stack/devlens-site`, branch `main`. Every push to `main` makes Cloudflare Pages rebuild https://devlensbd.org.

## 0. Check the run should publish (do this before anything else)
The routine is also started by GitHub pull-request webhooks (a `<github-trigger-context>` block in the prompt, for example "Event: pull_request.opened"). Those fires come at random hours, published the 7 Dec edition at 01:00 Dhaka and would duplicate or pre-empt the scheduled run.
- **Webhook fire or off-schedule fire** (prompt has a `<github-trigger-context>` block, or the Dhaka time is outside 05:00–11:00 (there is only a morning run)): do **not** research, publish, commit, push or notify. Do not write to the run log (a log commit still rebuilds the site). Reply with one line, "Skipped: not a scheduled run (webhook/off-schedule)", and stop. Reviewing or handling the PR itself is out of scope for this routine.
- **Scheduled fire, but an edition for today is already live** (today's date already in the run log as PUBLISHED, or today's stories on main): still run. Treat it as a top-up: research only what came out after that edition, skip stories already published, publish what is new (no minimum count), and only replace the lead if a new story outranks it under `homepage-rules.md`. Publish the morning Analysis/Research Summary only if today's edition does not have one.

## 1. Start
- Follow `claude/daily-run-card.md` (condensed steps, 17 Dec 2026). The steps below are the detailed reference.
- Append to `claude/devlens-run-log.md`: `- D Mon YYYY, HH:MM Dhaka, daily run, started` (note "fired late" if more than an hour off schedule).
- Attach the repo with push access (add_repo) if the session offers it; clone; `git fetch origin main` and work on top of `origin/main`.
- Apply any patches in `claude/pending/` with `git am` (oldest first). Delete them only after the site is live.
- Read `git log --oneline -15` to avoid repeating recent work.
- Test that sources are reachable (curl a few news sites). If none are, log the exact errors and stop; do not write from search snippets.

## 2. Lead photo
- The lead must have a photo before the run finishes. Follow "Lead photo" in `homepage-rules.md`. Check `image` on the lead post is not null before the final build.

## 3. Build
- Validate every JSON file in `src/data`.
- `npm install` if `node_modules` is missing, then `npm run build`. Fix every error before going on.
- Check `dist/index.html` shows the new lead.

## 4. Push, in this order
1. `git push origin HEAD:main`
2. If rejected: push to `auto/YYYY-MM-DD-daily`. The `auto-merge.yml` workflow checks the JSON, builds and merges it into `main`.
3. If both fail: `git format-patch origin/main --stdout > claude/pending/devlens-YYYY-MM-DD-daily.patch` and commit it to whatever branch can be pushed.
- Record the exact error text of every failed push.
- Commit messages: short summary of what changed. No model names.

## 5. Check
- Wait until https://devlensbd.org shows the new lead, and open at least one new story URL (`/YYYY/MM/DD/slug/`).

## 6. Finish
- Append the result to the run log: commit hash and story count, or the exact failure reason. Keep only the latest 60 entries.
- Commit and push the run log.
- Final report: lead (and its photo credit), number of stories and headlines, analysis title, jobs added and removed, funding changes, publish route, live check, outstanding issues.
- Do not post to social media. Do not send emails. Send one push notification with the summary when something was published or failed.

## Funding page (src/data/pages/funding.json)
- Funding sources (owner request, 14 Dec 2026: follow these regularly and keep the funding page up to date). Add every new open call that organisations working in Bangladesh can apply for, with a link to the funder's own notice. Skip calls that are closed, invitation-only or not open to Bangladesh.
  - Every run (new notices come most days):
    - UNDP procurement notices, country Bangladesh: https://procurement-notices.undp.org/
    - World Bank-financed procurement, Bangladesh: https://projects.worldbank.org/en/projects-operations/procurement?srce=both&countrycode_exact=BD
    - UNGM notices for Bangladesh (UNICEF and other UN agencies): https://www.ungm.org/Public/Notice
    - UN Partner Portal calls for expression of interest, Bangladesh (UNHCR, UNICEF, WFP, UNFPA): https://www.unpartnerportal.org
    - UN Women Bangladesh calls for proposals: https://asiapacific.unwomen.org/en/programme-implementation
    - BRAC e-Tender portal (owner request, 1 Jan 2027): https://tender.brac.net (Featured Tenders; WebFetch reads the list). List only consultancies, studies, evaluations, training, media, communications and event work for the development sector; skip supplies, construction, vehicles, furniture and IT hardware. Full notices need a supplier login, so state only what the public list shows. Link each as https://tender.brac.net/#RFP-NNNN (a unique link per notice keeps the homepage list correct), use the portal's deadline and remove it once past.
  - Mondays (calls come a few times a year; also check on any run where a news story mentions a new call from one of them):
    - Embassy of Japan, GGHSP: https://www.bd.emb-japan.go.jp/itpr_ja/11_000001_00181.html and What's New https://www.bd.emb-japan.go.jp/itpr_en/ (new manual each December; advised submission date 31 March each year; accepted all year).
    - German Embassy Dhaka, Small-Scale Projects: https://dhaka.diplo.de (yearly call; the 2026 call closed 31 March).
    - High Commission of Canada, Canada Fund for Local Initiatives (Bangladesh): https://www.international.gc.ca/world-monde/funding-financement/cfli-fcil/index.aspx?lang=eng
    - Australian High Commission Dhaka, Direct Aid Program: https://bangladesh.embassy.gov.au
    - U.S. Embassy Dhaka, Public Diplomacy notices: https://simpler.grants.gov (search "U.S. Mission to Bangladesh"). These fund public diplomacy, not general development work; say so in the note.
    - EU Delegation to Bangladesh calls: https://www.eeas.europa.eu/delegations/bangladesh and the EU Funding & Tenders portal.
    - Women's Peace and Humanitarian Fund, Bangladesh: https://wphfund.org/countries/bangladesh/
    - UN Trust Fund to End Violence against Women: https://untf.unwomen.org/en/grant-giving/call-for-proposals
    - UN Democracy Fund (yearly window, usually February): https://www.un.org/democracyfund/apply-for-funding
    - UNDP Bangladesh, GEF Small Grants Programme: https://www.undp.org/bangladesh
    - Commonwealth Foundation open grants call (yearly, usually September to October; Bangladesh eligible): https://commonwealthfoundation.com
    - IKI Small Grants: https://iki-small-grants.de/funding/
    - Start Fund Bangladesh alerts (member NGOs only; list an alert only if non-members can join as partners): https://startnetwork.org
    - Elrha research and innovation calls: https://elrha.org/funding
    - Manusher Jonno Foundation partner calls: https://www.manusherjonno.org/join-us/funding-opportunities/
    - BRAC Climate Bridge Fund calls for concept notes: https://www.brac.net
    - SAJIDA Foundation Climate Innovation Fund: https://sajida.org/sajidas-approach/catalysing-entrepreneurship/impact-partners/climate-innovation-fund
    - ADB calls and events, and WFP Innovation Accelerator challenges: https://innovation.wfp.org/wfp-innovation-challenge
  - If a source page will not load, note it in the run log and move on; do not list a call from an aggregator (fundsforNGOs, DevelopmentAid) until the funder's own page confirms it.
- Status labels: OPEN, CLOSING SOON (deadline within 7 days), UPCOMING, CLOSED. The page has one section, "Open now"; add an "Upcoming" section only when there is an item for it. There is no "Recently closed" section.
- Delete items past their deadline (the page also hides them on its own once the deadline passes). Update "Last checked: D Month YYYY."
- Keep `home.json` `funding` and `pills.fundingOpen` in step.
- `src/pages/funding.astro` reads these tables and shows them as cards with a deadline calendar. Keep the table layout: headings "Open now" and "Upcoming" (optional); columns Opportunity (link, then `<br><small>` note), Funder, Size, Deadline ("30 Nov 2026" or "Rolling"), Status. An optional "Sector" column (a jobs sector name or id from `jobs.json`) sets a call's sector; without it the page guesses the sector from keywords. The page works out status from the deadline, so a call past its deadline drops out of "Open now" on its own.

## Sectors and data
- Sector counts, the total number of stories and the "Counts updated" date on /sectors/ are worked out at build time (22 Dec 2026). Do not edit them in `sectors.json`.
- Data pages and key numbers use official figures only.

## Source access from cloud runs (checked 24 Nov 2026)
The egress proxy lets every source through. Some sites themselves block automated requests with a Cloudflare bot challenge (HTTP 403, header `cf-mitigated: challenge`). Do not try to get around these blocks (no headless browsers or other tricks). Use the sources that work, and cover blocked outlets' stories through other outlets that can be checked.
- Works with plain requests: The Daily Star, The Business Standard, Prothom Alo (Bangla and English), bdnews24 (English and Bangla), Bonik Barta, UNB (homepage `https://unb.com.bd/`), Financial Express (homepage `https://thefinancialexpress.com.bd/`), ReliefWeb (pages and RSS; its API returns 403 without an approved appname).
- Daily Waadaa (owner request, 8 Dec 2026): check the whole site every run, not just one section (checked 8 Dec 2026: pages load). Start with `https://dailywaadaa.com/latest`, then every menu section: `/bangladesh`, `/business`, `/feature`, `/long-read`, `/world`, `/fact-check`, `/politics`, `/opinion`, `/lifestyle`, `/arts` (sports only if there is a development angle). Stories also sit under sub-sections that are not in the menu, such as `/education`, `/foreign-affairs`, `/crime` and `/reflections`, so read the article lists, not just the menu. Section pages show only the newest items (a "Load More Stories" button hides the rest), so cover the last 36 hours through `/latest` and the sections together. No site search was visible on 8 Dec; if one appears, also search it for sector terms (NGO, BIDS, research, study, UN, donor, health, education, climate, Rohingya, migration, garment). Article URLs look like `/<section>/YYYY/MM/DD/<slug>`; the site serves both `www.dailywaadaa.com` and `dailywaadaa.com`. Fetched pages can be cached copies a few hours old, so check the newest date on the page. It covers research launches and conference papers that other outlets miss (on 8 Dec it had the BIDS occupational hazards paper with full figures and authors). Open article URLs without tracking parameters such as `?fbclid=`, which make the URL too long to fetch. Its lead images can be AI-generated, so never use them. Like any outlet, it counts as one source: confirm its figures with a second outlet or the primary source.
- Dhaka Post: RSS works at `https://www.dhakapost.com/rss/rss.xml`; the site itself is challenged.
- Blocked by Cloudflare challenge: Dhaka Tribune, New Age, Samakal, Kaler Kantho, BSS, Jugantor, Ittefaq, Desh Rupantor.
- Bangla requirement: Prothom Alo and bdnews24 Bangla are reliable; Bonik Barta and the Dhaka Post RSS are backups.
- To open the blocked sites, the owner would need to arrange access with the publishers (an allowlisted feed or API) or check those sites by hand in a manual browser session.

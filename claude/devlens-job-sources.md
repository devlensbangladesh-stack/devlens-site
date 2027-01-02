# Devlens job sources

> **Scheduled runs (from 18 Dec 2026):** read `claude/daily-run-card.md` first and follow it. This file is reference only: open it just for the section the card names. Do not read it in full at the start of a run.

Up to 10 new jobs per run. Check a rotating subset of the sources below (not all every run) and note which ones in the run log.

## Source priority (owner request, 15 Dec 2026)
On 15 Dec 2026, 73 of 82 open jobs linked to dohaj.com, so the jobs page looked like a copy of one job board. From now on:
1. Start every run with direct sources: the priority employers, the major NGO and INGO portals, and the UN and donor portals below. Fill as many of the 10 slots from them as you can.
2. Use job boards (Dohaj, Nextjobz, Alokito Jobs, Students.bd, Bdjobs, BDRecruit) only after that, to fill remaining slots. No more than 3 of a run's new jobs may link to one of these boards.
3. Never link to dohaj.com (owner rule, 15 Dec 2026). Use it only to spot jobs, then open the advert it copied (its "Apply by BDJOBS" button) and link that. The same goes for any board that reposts other boards' adverts: link the original.
4. In the run log table, add a line: new jobs linked to the employer's own site vs linked to a job board.
Each card on the site shows "Source: <employer> official site" or "Source: <board> (job board)", worked out from the `url` (see `jobSource` in `src/lib/data.js`). A new job board you start using must be added to `JOB_BOARDS` there, or its jobs will wrongly show as official.

## Priority employers (Google Trends, December 2026)
People in Bangladesh search "<employer> job circular" far more than job titles, and mostly for large national NGOs. Search interest: BRAC far ahead of everyone (about 59), then UN jobs (7), ASA (6), icddr,b (6), BURO Bangladesh (5); UNICEF, Save the Children and Grameen Bank about 1. Rising: ASA, MSF, World Vision, Jagorani Chakra Foundation, job fairs.
- Check BRAC's own careers page every run, and ASA, BURO Bangladesh and icddr,b in most runs. Also rotate in Jagorani Chakra Foundation, TMSS, Shakti Foundation, Uddipan, SAJIDA Foundation and Grameen Trust when other sources are thin.
- Use the employer's own careers page or official circular (PDF or notice). Record the URL you used in the run log the first time, so later runs can go straight to it.
- Use the employer's usual short name in `badge` (for example `BRAC`, `ASA`, `BURO Bangladesh`). The badge decides the employer page: any employer with 3 or more open jobs gets its own page at `/jobs/employer/<slug>/` ("BRAC Job Circular 2026"), built automatically. Keep badges consistent so jobs from the same employer group together.
- Check PKSF's e-Recruitment page every run: https://recruitment.pksf.org.bd/ lists all open circulars with deadlines. Each circular opens at `viewCircular?id=<n>`; link to that page and read the ToR PDF behind "View ToR" for details. Use badge `PKSF`, org "Palli Karma-Sahayak Foundation (PKSF)" (added on the owner's request, 3 Dec 2026).
- Check Padakhep's careers portal every run: https://career.padakhep.org/jobs lists all open posts with deadlines. Each job opens at `career.padakhep.org/jobs/<id>`; link to that page. Use badge `Padakhep`, org "Padakhep Manabik Unnayan Kendra" (added on the owner's request, 14 Dec 2026).
- Many ASA and BURO circulars are for branch-level microfinance posts with Bangla adverts. They count as development-sector jobs: translate the title into English and keep the original advert link.

## Check on every run (owner request, 23 Dec 2026)
On 23 Dec 2026 the owner found an open UN Volunteers post that runs had missed: the UNV portal was not in this file and NRC was only in the rotating list. These two are not part of the rotation:
- UN Volunteers, Bangladesh: https://app.unv.org/?country=BGD (needs a browser; the list loads with JavaScript). Link `https://app.unv.org/opportunities/<id>`, badge `UN Volunteers`, `employmentType` `VOLUNTEER`. A closing time of 00:00 means the day before is the last day to apply.
- NRC Bangladesh: https://ekum.fa.em2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2019/jobs (search Bangladesh). Badge `NRC`. Skip posts whose text says "only open to internal NRC employees".
Then read the newest listings on https://www.impactpool.org/countries/Bangladesh and UN Talent, and compare them with `jobs.json`. If more than 10 good jobs are open, add those closing soonest first and name the rest in the run log so the next run adds them.

## Aggregators (check after the direct sources; ReliefWeb, UN portals and Impactpool first, as they carry the employer's own advert)
- ReliefWeb Bangladesh jobs: RSS `https://reliefweb.int/jobs/rss.xml?advanced-search=%28C31%29` (the API returns 403 without an approved appname). Web list: https://reliefweb.int/jobs?list=Bangladesh%20Jobs&advanced-search=%28C31%29
- UN in Bangladesh joint jobs portal: https://bangladesh.un.org/en/jobs
- UN Talent, Bangladesh: https://untalent.org/jobs/in-anything/contract-all/bangladesh
- Bdjobs, NGO/Development category: https://www.bdjobs.com/
- Nextjobz NGO section: https://nextjobz.com.bd/ngo-jobs
- Impactpool (IRC, NRC, DRC, UNHCR, IOM, UNOPS, CIMMYT, GiveDirectly, EU Delegation)
- UNjobs.org Bangladesh (FHI 360, Winrock, Ipas, Heifer, IOM, Fred Hollows)
- unvacancies.org (UNHCR, UN Women, World Bank)
- Bangladesh NGO job boards (gap-fillers only, at most 3 new jobs a run in total; see Source priority): nextjobz.com.bd, alokitojobs.com, bdrecruit.net, students.bd, bdjobs.com (NGO/Development category), and dohaj.com last
- Original source only: never use a reposting board's page (dohaj.com, nextjobz, alokitojobs, bdrecruit, students.bd) as `url` or in `ref`. Link the employer's own careers page or circular, or the employer's Bdjobs advert (`https://jobs.bdjobs.com/jobdetails/?id=<n>`, ref `Ref: Bdjobs <n>`). If no original advert can be found, skip the job. Exception: when the employer itself posted the job on a board (an employer account with applications taken on that board, as with Christian Service Society on Nextjobz), that board page is the original advert and may be used. An employer whose careers page only links out to a board (Dhaka Ahsania Mission links to alokitojobs) gets its own careers page as `url`.

## Major NGO and INGO portals (check before the aggregators; added 14 Dec 2026)
- BRAC: https://careers.brac.net/ (JSON feed from 18 Dec 2026: https://er-api.brac.net/api/v1/job/public/job-posts/?limit=200; the old /api/v1/jobs route is 404)
- Save the Children Bangladesh: https://www.savethechildren.net/bangladesh/bangladesh-jobs
- ActionAid Bangladesh: https://jobs.actionaidbd.org/
- CARE Bangladesh: https://ca02.carebangladesh.org/careers (older address: https://career.carebangladesh.org/)
- WaterAid Bangladesh: https://www.wateraid.org/bd/jobs-opportunity
- icddr,b: https://career.icddrb.org/ (skip posts marked internal)
- Friendship: https://friendship.ngo/careers
- Good Neighbors Bangladesh: https://gnbangla.org/jobs/
- Islamic Relief Bangladesh: https://islamicrelief.org.bd/stay-informed/jobs/
- Padakhep: https://career.padakhep.org/jobs
- Bangladesh Mahila Parishad: https://mahilaparishad.org/ (yearly hiring page, e.g. https://mahilaparishad.org/career-opportunities-2026/; several posts can share one page, so give each its own `ref`; badge `Bangladesh Mahila Parishad`; added on the owner's request, 20 Dec 2026)
- HEED Bangladesh: https://heed-bangladesh.com/career/ (added on the owner's request, 2 Jan 2027). The page shows no dates and mixes in old adverts going back to 2024, and its links go to Bdjobs, so never list a job from it without confirming the deadline on the advert itself. New posts can be missing from it, so also search the web for "HEED Bangladesh" / "হীড বাংলাদেশ" job notices. Link the Bdjobs advert; badge `HEED Bangladesh`, org "HEED Bangladesh".
If a link here no longer works, find the current one, use it, update this file and say so in the run log.

## UN and donor portals (filter location to Bangladesh, Dhaka or Cox's Bazar)
- UNDP Bangladesh: https://www.undp.org/bangladesh/careers
- UNICEF: https://jobs.unicef.org/
- WFP: https://www.wfp.org/careers
- IOM: https://www.iom.int/careers
- GIZ: https://www.giz.de/en/jobs/
- World Bank: https://www.worldbank.org/en/about/careers (listings at worldbankgroup.csod.com)

## Careers pages (rotate)
- UN: UNICEF (jobs.unicef.org), UNDP, UNFPA, WFP, WHO, UNHCR, IOM, ILO, UN Women, UNOPS
- Lenders and donors: World Bank (worldbankgroup.csod.com), ADB, JICA, EU Delegation, FCDO, GIZ
- International NGOs: Save the Children, Plan International, ActionAid Bangladesh, IRC, NRC, DRC, CARE, Oxfam, World Vision, HELVETAS, MSF, The Asia Foundation, Winrock, FHI 360
- National NGOs and institutes: BRAC, icddr,b, Dhaka Ahsania Mission, SAJIDA Foundation, Rupantar, NGO Forum for Public Health, Pulse Bangladesh, Mukti Cox's Bazar, WAVE Foundation, PKSF, Padakhep, TIB, BIDS, CPD (https://cpd.org.bd/position-to-be-filled-up-immediately/ and its internship call https://cpd.org.bd/internship-at-cpd/, added on the owner's request, 15 Dec 2026)

## Internships (owner request, 15 Dec 2026)
Search for internships on every run, alongside jobs: run queries such as "internship Bangladesh NGO", "research internship Dhaka", "UN internship Bangladesh", and check the internship pages of research bodies (CPD, BIGD, BIDS, SANEM, icddr,b), UN agencies (UNDP, UNICEF, UNFPA, UN Women, WFP internship programmes filtered to Bangladesh) and large NGOs (BRAC, Save the Children, BLAST: internship@blast.org.bd). Paid and unpaid internships both count; skip any that charge a fee. Add them to `jobs.json` like any job, with `"employmentType": "INTERN"` and the word "Internship" in `contract`. The site then shows an "Internship" label on the card and lists them in the Internships section of /jobs/ (see `isInternship` in `src/lib/data.js`). Internships do not count towards the 10-new-jobs cap; add up to 5 a run on top.

## Rules
- Only jobs based in Bangladesh, or regional roles that can be based in Bangladesh.
- Open the original advert and confirm title, organisation, location and deadline. Link to the employer's own page when it exists.
- Valid locations include Dhaka, Cox's Bazar, Sylhet, Khulna, Rajshahi, Chattogram, Rangpur, Barishal, Mymensingh, other districts, and remote roles open to people in Bangladesh.
- Skip duplicates: check `url` and `ref` in `src/data/jobs.json`, and also treat the same organisation plus the same normalised title plus the same deadline as a duplicate.
- Skip any job whose deadline has already passed. If an advert gives no deadline ("rolling"), leave `deadline` out; the archive script retires it 30 days after `added`.
- Fetching: wait about 2 seconds between requests to the same site and respect robots.txt. If a site blocks access or times out, note it as skipped in the run log and carry on; never try to get around a block.
- End every run log with a short table: total found, new published, duplicates skipped, closed jobs archived, and any URLs that failed.
- Publish by committing `src/data/jobs.json` (after `npm run build` passes) with the message `chore(jobs): update Bangladesh NGO/INGO listings [YYYY-MM-DD]` and pushing to `main`; Cloudflare Pages deploys it.
- Closed jobs: do not delete them by hand. Run `node scripts/archive-closed-jobs.mjs` on every update. It moves jobs whose `deadline` is before today (and jobs with no deadline 30 days after `added`) from `jobs.json` to `src/data/jobs-closed.json`, where a job with a page keeps its address for 60 days as a "This job has closed" page instead of a 404. Search visitors who land on an old job then see open jobs and get counted in Analytics.
- A job removed early because the advert is gone (not because its deadline passed): delete it from `jobs.json` as before; do not archive it.

## Schema (src/data/jobs.json, `jobs` list)
```json
{
  "title": "Media and Advocacy Consultant, 12 months",
  "org": "UNICEF",
  "badge": "UNICEF",
  "sector": "development-cooperation",
  "url": "https://jobs.unicef.org/en-us/job/597003",
  "location": "Dhaka (office-based with travel)",
  "nationals": true,
  "consultancy": true,
  "contract": "National consultancy · 12 months",
  "ref": "Ref: UNICEF 597003",
  "deadline": "2026-11-26",
  "deadlineText": "26 November 2026",
  "button": "View advert",
  "added": "2026-11-19",
  "featured": "UN AGENCY"
}
```
- `sector`: one of the ids in `jobs.json` `sectors`.
- `button`: always `"View advert"`. Every advert button on the site reads plain "View advert", never "View advert on <site>" or "Apply on <site>".

## Job pages and Google for Jobs (do this for every new job)
A job with a `description` gets its own page at `/jobs/<slug>/`. **Since 27 December 2026 the page prints only our own `summary` and the key facts, with a link to the employer's advert. The advert text itself is never shown and no JobPosting data is added**, because AdSense does not allow republished text. So `summary` is now required for every job: two or three sentences in our own words on what the person will do, who it suits and the main requirement. **Since 2 January 2027 (owner decision) open job pages are indexed and in the sitemap when `summary` has 20 words or more** (`isJobIndexed` in `src/lib/data.js`); closed jobs and plain employer lists stay `noindex`. Keep summaries original and specific: never paste advert text. For every new job, while the advert is open:
- `description` (required for a page): the advert's own job description as simple HTML (`<p>`, `<ul>`, `<li>`, `<strong>`, `<h3>`): purpose, responsibilities, qualifications, how to apply. Copy it from the advert; do not write or pad it. Leave out the employer's boilerplate about benefits only if it is very long. Needs at least 60 words or no page is built. If the advert is a PDF or image only, skip the field. (Reference copy only: it is not printed on the site.)
- `posted`: the date the advert was published, `YYYY-MM-DD`, when the advert shows it. Otherwise leave it out and `added` is used.
- Optional, only when the advert states it: `employmentType` (`FULL_TIME`, `PART_TIME`, `CONTRACTOR`, `TEMPORARY`, `INTERN`, `VOLUNTEER`; consultancies default to `CONTRACTOR`), `city` (the duty-station town, if `location` is vague), `remote: true` (fully home-based in Bangladesh), `salary` (`{"min": 80000, "max": 120000, "currency": "BDT", "unit": "MONTH"}`), `orgUrl` (employer's homepage), `summary` (one or two plain sentences for the top of the page).
- Never invent a description, salary or date. Google penalises job data that does not match the advert.
- Do not change a job's `title`, `badge` or `url` after it is added: the page address is built from them. If one must change, set `"id"` to the old slug (shown in the page URL) to keep the address.
- `featured`: optional, `"UN AGENCY"`, `"NATIONAL NGO"` or `"INGO"`. The owner can also pin a job as `"DONOR"`. A paid placement also gets `"sponsored": true`, which shows "Sponsored" on the card (22 Dec 2026). Never set it unless the owner confirms the booking.
- Pinned top featured job (owner request, 20 Dec 2026): Winrock International "Government Engagement Lead, Bangladesh SETU (USDA Food for Progress)", Dhaka, must stay the FIRST entry in `jobs.json` (top of the homepage Featured jobs) until its deadline, 23 December 2026. Do not move it, remove its `featured` value or put new jobs above it. After the deadline, the archive script moves it to `jobs-closed.json` as usual. (The earlier FCDO pin ended on 14 December 2026.)
- Copy the field set of an existing job of the same kind; omit optional fields rather than inventing values.

## Employer guides (owner approved, 2 Jan 2027)
- `src/data/employer-guides.json` holds Devlens's own guide for an employer, keyed by the employer page slug (`checked`, `bn`, `description`, `html`). An employer page is open to Google and in the sitemap only when it has a guide here. Every other employer page stays noindex. Do not remove that rule.
- Employer pages never disappear (2 Jan 2027): `src/data/employer-pages.json` lists every employer that has had a page, and the archive script adds new ones. With no open jobs the page says so and links to other jobs. Do not delete entries.
- First guide: BRAC. A new guide needs original content from the employer's official pages and Devlens's own listings, and the owner's approval.
- Recheck a guide every three months, or sooner when an advert it links to has closed: update the examples, the figures and `checked`.

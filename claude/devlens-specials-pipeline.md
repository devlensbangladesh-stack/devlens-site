# Devlens Specials pipeline

> **Scheduled runs (from 18 Dec 2026):** read `claude/daily-run-card.md` first and follow it. This file is reference only: open it just for the section the card names. Do not read it in full at the start of a run.

A Devlens Special is a longer original report on one issue that matters to the NGO sector, for example "Aid cuts are pushing Bangladesh's NGOs from services to lending" (13 November 2026).

## When
- About one a week. A scheduled run should not publish a Special unless the owner has asked for that topic; it can propose one in the final report instead.

## Choosing a topic
- A trend across several recent stories, a new study or official dataset, or a question NGOs are asking (funding, regulation, staffing, safety).
- There must be enough verifiable evidence: official data, published research, on-record interviews or public statements.

## Writing
- 1,200 to 2,000 words. Follow `devlens-writing-standard.md`.
- Sections: intro (the finding in two or three sentences), the evidence, what it means for NGOs and donors, what could change, limits of the evidence, sources.
- Every figure attributed and linked.
- Don't open the body with a "DEVLENS SPECIAL/EXPLAINER/ANALYSIS · topic · date · byline" line. The story page already shows the categories, date and byline above the headline.
- Don't open the body with an italic summary paragraph. The story page already shows the `excerpt` as the standfirst under the headline, so a second summary in the body reads as a repeat.

## Publishing
- Post JSON with categories `["devlens-special"]` (Specials are kept out of the homepage "latest" list).
- Set `home.json` `special` to `slug`, `label` ("Special report · Topic"), `headline`, `summary`, `published` (YYYY-MM-DD).
- Move the previous Special into `pinnedSpecials` (same fields) so it shows under "Previous special reports".
- A Special needs an image before it goes live (see `devlens-needs-images.md`).

## Log
- 4 Dec 2026, 07:55 Dhaka (scheduled, owner's pick): "Who pays for health care in Bangladesh as aid falls?" (slug `who-pays-for-health-care-bangladesh-aid-falls-dengue-measles`). Homepage lead via `scheduledLead`. Four interactive charts. Photo: Jadabpur Berbari Community Clinic (Tms masum, Wikimedia Commons, CC BY-SA 4.0), queued in `photo-queue.json`.
- 11 Dec 2026, 07:55 Dhaka (owner's pick, scheduled the night before): "Three more years: is Bangladesh using its LDC extension, or waiting it out?" (slug `bangladesh-ldc-extension-three-more-years-reforms`). Scheduled with `publishAt` and `scheduledLead` (`special: true`). Lead graphic by Devlens with a Chittagong port photo (Roy Upam, Wikimedia Commons, CC BY-SA 4.0), already in `public/media/2026/12/`. When the morning run makes it the real lead and Special, move the health financing Special ("Who pays for health care in Bangladesh as aid falls?") to the front of `pinnedSpecials`, and keep the LDC story as the lead for the whole of 11 December.
- 21 Dec 2026, 07:55 Dhaka (owner's pick, scheduled the night before): "Less aid, more need: Bangladesh's development sector in 2026" (slug `bangladesh-development-sector-2026-year-in-review-aid-poverty-ngos`), a 2026 year-in-review. Scheduled with `publishAt` and `scheduledLead` (`special: true`). Lead graphic by Devlens (no photo), already in `public/media/2026/12/`. Seven interactive charts. When the morning run makes it the real lead and Special, move the LDC Special ("Three more years: is Bangladesh using its LDC extension, or waiting it out?") to the front of `pinnedSpecials`, and keep the year-in-review as the lead for the whole of 21 December.

- 1 Jan 2027 (owner's pick, published on request): "Bangladesh widens cash aid to poor families as donors cut back" (slug `bangladesh-2027-outlook-family-card-cash-aid-donors-cut-back-ngos`). Homepage lead and Special for the day, replacing the foreign aid and debt story, which moved to Also today. Owner asked for no sources in the story; `sourcesOmitted: true` on the post hides the "every figure is attributed" line in the newsroom box. Byline: Devlens Editorial Team. Photo by AWM Anisuzzaman.

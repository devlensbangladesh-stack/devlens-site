# Site care log

One line per weekly run, newest last. Keep the latest 30.

- 7 Dec 2026 | setup | checker added; fixed 1 broken link (dengue story dated link) | 0 errors, 58 warnings (long story titles, 6 jobs without employment type) | Search Console: 261 indexed, 65 not indexed

- 2026-12-08 (manual): Web Vitals fix from Cloudflare RUM data. Self-hosted Manrope and Source Serif 4 in public/fonts (Google Fonts removed), WebP 640/1280 variants built after astro build (integrations/webp-variants.mjs, srcset via src/lib/img.js), cache headers for /media, /fonts, /_astro, and only one high-priority image per story.

- 2026-12-08 (manual SEO check): Search Console 334 indexed, 70 not indexed. Added public/_redirects (old dengue story date, cut-off islamic- link) and a "This job has closed" message on the 404 page for expired job addresses. Other not-indexed items are expected: expired jobs (404), tag pages under 5 stories and /search/ (noindex on purpose), new stories waiting to be crawled. Sitemaps OK (409 + 16), job postings 8 valid, breadcrumbs 52 valid, events 7 valid.

- 2026-12-08 (manual): AdSense rejected the site for "low value content". Stories under 250 words (short rewrites of other outlets, not analysis/special/research) now get noindex, are left out of both sitemaps and carry no ad unit (isThin in src/lib/data.js; 30 stories at the time). Ad unit also removed from jobs, employer, job detail, contact, privacy, advertise, submit and subscribe pages (Base `ads` prop).
- 2026-12-08 (manual, part 2): New /outbreak-tracker/ page (measles and dengue, daily DGHS figures from Devlens stories; generator scripts/outbreak-tracker.py). 14 daily-count stories tagged "tracker", now noindex with a link to the tracker. Linked from Data page, Health dashboard sources, footer and About. Content quality rules added to devlens-writing-standard.md (no daily-count stories, 300-word minimum, 2 original pieces a week).
- 9 Dec 2026 | weekly | 0 errors; fixed 2 job markup warnings (contract wording for MSF Pharmacy Supervisor, Save the Children Senior Officer Education) | 13 warnings left (9 long job titles, 3 jobs whose advert states no contract type, 1 recent story without photo) | Search Console and Analytics not checked: Claude in Chrome not available in this cloud run | Job and funding link checks blocked: shell network allowlist and web reader both refused the sites | 21 undated jobs added 11-12 Nov (impactpool, unjobs) unverified and likely stale

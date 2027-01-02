# Site care and growth (weekly run)

The owner has no time to check the site. This weekly run keeps devlensbd.org working, findable and useful, fixes what it safely can, and reports the rest. It does not write news; the daily update does that.

Write in plain English. No em dashes, no hype words.

## Known setup
- Site: Astro on Cloudflare Pages, project `devlensbd`, built from `main`. www, http and devlensbd.pages.dev redirect to https://devlensbd.org (Cloudflare Bulk Redirect).
- Google Analytics 4: property p566682568 (account a418060598), stream G-3YHGTJQSVP inside GTM container GTM-WRBKFDLZ. On the live site Analytics loads through Cloudflare Zaraz (cookies cfz_google-analytics_v4), so there is no Google tag in the code (checked 22 Dec 2026). Cross-domain and unwanted-referral settings already cover devlensbd.pages.dev. For user numbers use the saved comparison "Real users (no data-centre bots)".
- Cookie choices (owner request, 2 Jan 2027): Google Analytics and ads stay off until the reader allows them. The logic is the inline script in `src/layouts/Base.astro` and `src/components/CookieConsent.astro`. Zaraz `autoInjectScript` is set to false in Cloudflare on purpose; the site loads `/cdn-cgi/zaraz/i.js` itself after a yes. Do not turn automatic loading back on. Expect Google Analytics totals to fall from 2 January 2027, because it now counts only readers who agree; use Cloudflare Web Analytics for trends. Before ads run, switch on Google's certified European message in AdSense > Privacy & messaging. Terms page: `/terms/`.
- Search Console: domain property `sc-domain:devlensbd.org`. Sitemaps: /sitemap.xml and /news-sitemap.xml.
- robots.txt blocks AI training crawlers, SEO scrapers and site copiers on purpose and allows all search engines. Do not change it.
- Email: Cloudflare Email Routing. submit@devlensbd.org and a catch-all forward to devlensbangladesh@gmail.com. Do not touch the MX, SPF or DKIM records.
- Automatic check: `node scripts/site-check.mjs` after `npm run build`. The GitHub workflow "Site check" runs it after every push and twice a day, and keeps one open issue labelled `site-check` while errors exist.

## 1. Health (every run)
1. Clone, `npm ci`, `npm run build`, `node scripts/site-check.mjs --md /tmp/check.md`.
2. Read any open `site-check` issue: `gh api "repos/devlensbangladesh-stack/devlens-site/issues?labels=site-check&state=open"` (use `gh api` REST calls; `gh issue`, `gh pr` and other GraphQL commands are blocked in Claude sessions).
3. Fix every error. Typical fixes:
   - Broken internal link: find the right URL (often the story's date in the address is wrong) and change only that link.
   - Past-deadline jobs left in `jobs.json`: run `node scripts/archive-closed-jobs.mjs` (never delete them by hand; closed jobs keep a "This job has closed" page for 60 days). Expired JobPosting markup on a built page is a template bug: closed pages must not carry it.
   - Sitemap or canonical problems: fix the template in `src/pages` or `src/lib`, never by hand-editing built files.
   - Stalled daily update (no new story for 2+ days): do not write stories. Report it at the top of the report.
4. Warnings: fix the safe ones. Missing meta descriptions, images without alt text, job `employmentType` that the advert's contract wording states. Do not rewrite story headlines to shorten them; editorial titles stay as published.
5. Check the links people click most:
   - Every open job's `url` and every open funding call's link. Request each one (plain HTTP GET, follow redirects). If the advert is gone (404 or "position closed" page), and a quick check of the employer's careers page confirms it, remove the item. If a site blocks automated requests (403 or a bot challenge), leave it.
   - The external links in the newest 20 stories. Report dead ones; fix only when the new address of the same document is certain.
6. Keep JSON formatting as it is (2-space indent, same key order). Edit with targeted replacements, not by re-serialising whole files.

## 2. Findability (every run)
Use the owner's Chrome (Claude in Chrome tools) for Search Console and Analytics. If Chrome is not reachable or asks for a sign-in, skip this section and say so in the report.
1. Search Console, Pages report: note indexed vs not indexed and the reasons. Real faults (404, noindex, redirect, canonical, server error) get fixed in the code. "Discovered" or "Crawled, currently not indexed" is normal for a new site; report the count trend only.
2. Search Console, Job postings and other Enhancements: report valid and invalid counts; fix invalid items in `jobPostingLd` in `src/lib/data.js`.
3. Search Console, Performance (last 28 days): list the queries in positions 5 to 20 with impressions but few clicks. If a hub page (jobs, funding, data, research-evidence, sectors, employer pages) matches the query, improve that page's title or meta description in its template. Do not change story headlines.
4. URL Inspection: request indexing for up to 5 important pages published or changed since the last run (new employer pages, big Specials or Analysis, hub pages that changed). Never more than 5 per run.
5. Analytics (last 7 days, "Real users" comparison): active users, top pages, top sources, and anything unusual (a source suddenly large, self-referrals, a jump in bot cities).

## 3. Usefulness (every run, small steps)
Pick at most two improvements a week that help readers find what they came for: NGO staff, donors, researchers and job seekers in Bangladesh's development sector. Examples: a hub page that should link to the newest work; an employer or sector that now deserves its own page; a stale data page; an "Opportunities" box that shows nothing useful. Make the change only when it is small, safe and clearly better; otherwise describe it in the report as a suggestion.

Never: change the design system, remove sections the owner asked for, add ads or tracking, add paid tools, or change editorial rules in `devlens-writing-standard.md`.

## 4. Publish
Follow `publish-workflow.md` (build, then `git push origin HEAD:main`; if rejected, push to `auto/YYYY-MM-DD-sitecare`, which merges itself). Commit messages describe the change. Afterwards open the changed pages on https://devlensbd.org to confirm.

## 5. Report
Append one line to `claude/site-care-log.md` (date, errors fixed, warnings left, indexed pages, notes; keep the latest 30 lines). Then send one push notification with:
- what was fixed, with numbers
- what is wrong and needs the owner (if anything), in one line each
- search: indexed pages, clicks and impressions this week vs last, best query
- readers: users this week (real users) vs last

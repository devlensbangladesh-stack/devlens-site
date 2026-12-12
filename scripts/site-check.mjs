// Site check: reads the built site in dist/ and the data in src/data/, and reports problems.
// Run after `npm run build`:  node scripts/site-check.mjs  [--md report.md]
// Exit code 1 when there are errors (things that are broken), 0 when only warnings or nothing.
// No dependencies, so it runs the same in GitHub Actions and in a Claude session.
import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist';
const SITE = 'https://devlensbd.org';
const errors = [];   // broken: must be fixed
const warnings = []; // worth fixing, not urgent
const err = (area, msg) => errors.push([area, msg]);
const warn = (area, msg) => warnings.push([area, msg]);

if (!fs.existsSync(DIST)) { console.error('dist/ not found. Run npm run build first.'); process.exit(2); }

// Today in Dhaka.
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date());
const daysAgo = (iso) => Math.round((Date.parse(today) - Date.parse(iso.slice(0, 10))) / 86400000);

// ---- Collect built pages ----
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else files.push(p);
  }
})(DIST);
const exists = new Set(files.map((f) => '/' + path.relative(DIST, f).split(path.sep).join('/')));
const urlOf = (f) => '/' + path.relative(DIST, f).split(path.sep).join('/').replace(/index\.html$/, '');
const resolves = (href) => {
  const p = decodeURI(href.split('#')[0].split('?')[0]);
  if (!p || p === '/') return true;
  return exists.has(p) || exists.has(p.replace(/\/?$/, '/') + 'index.html') || exists.has(p + '.html');
};

const pages = files.filter((f) => f.endsWith('.html'));
const titles = new Map();
const broken = new Map(); // href -> [pages]
const pick = (re, s) => (s.match(re) || [])[1];
const decode = (s = '') => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const f of pages) {
  const url = urlOf(f);
  if (url.startsWith('/404')) continue;
  const html = fs.readFileSync(f, 'utf8');
  const noindex = /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html);
  const title = decode(pick(/<title>([\s\S]*?)<\/title>/i, html) || '').trim();
  const desc = decode(pick(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i, html) || '');
  const canon = pick(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i, html);
  const h1s = (html.match(/<h1[\s>]/gi) || []).length;

  if (!noindex) {
    if (!title) err('Page', `${url} has no <title>`);
    else {
      if (title.length > 75) warn('Title', `${url} title is ${title.length} characters (Google shows about 60): "${title.slice(0, 80)}"`);
      if (!titles.has(title)) titles.set(title, []);
      titles.get(title).push(url);
    }
    if (!desc) warn('Description', `${url} has no meta description`);
    else if (desc.length < 60) warn('Description', `${url} description is only ${desc.length} characters`);
    if (!canon) err('Canonical', `${url} has no canonical link`);
    else if (new URL(canon, SITE).pathname !== url) err('Canonical', `${url} canonical points to ${new URL(canon, SITE).pathname}`);
    if (h1s !== 1) warn('Heading', `${url} has ${h1s} <h1> headings (should be 1)`);
  }

  // Structured data must parse.
  for (const [, block] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const d = JSON.parse(block);
      if (d['@type'] === 'JobPosting') {
        for (const k of ['title', 'description', 'datePosted', 'hiringOrganization']) if (!d[k]) err('Job markup', `${url} JobPosting is missing ${k}`);
        if (!d.jobLocation && !d.jobLocationType) err('Job markup', `${url} JobPosting has no location`);
        if (d.validThrough && d.validThrough.slice(0, 10) < today) err('Job markup', `${url} is an expired job still on the site (closed ${d.validThrough.slice(0, 10)})`);
        if (!d.employmentType) warn('Job markup', `${url} has no employmentType`);
      }
    } catch (e) { err('Structured data', `${url} has invalid JSON-LD: ${e.message.slice(0, 80)}`); }
  }

  // Internal links and images.
  for (const [, href] of html.matchAll(/<a\s[^>]*href="(\/[^"]*)"/gi)) {
    if (href.startsWith('//') || /^\/(cdn-cgi|search)\b/.test(href)) continue;
    if (!resolves(href)) { if (!broken.has(href)) broken.set(href, []); broken.get(href).push(url); }
  }
  for (const [tag] of html.matchAll(/<img\s[^>]*>/gi)) {
    const src = pick(/src="([^"]*)"/i, tag);
    if (src && src.startsWith('/') && !resolves(src)) err('Image', `${url} uses a missing image ${src}`);
    if (!/\salt=/i.test(tag)) warn('Image', `${url} has an image with no alt attribute (${(src || '').slice(0, 60)})`);
  }
}
for (const [href, from] of broken) err('Broken link', `${href} (linked from ${from.length} page${from.length > 1 ? 's' : ''}, e.g. ${from[0]})`);
for (const [t, urls] of titles) if (urls.length > 1) warn('Duplicate title', `"${t.slice(0, 70)}" is used by ${urls.length} pages: ${urls.slice(0, 3).join(', ')}`);

// ---- Sitemaps ----
for (const sm of ['sitemap.xml', 'news-sitemap.xml']) {
  const p = path.join(DIST, sm);
  if (!fs.existsSync(p)) { err('Sitemap', `${sm} is missing`); continue; }
  const locs = [...fs.readFileSync(p, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!locs.length) err('Sitemap', `${sm} lists no pages`);
  for (const loc of locs) {
    const u = new URL(loc);
    if (u.host !== 'devlensbd.org') err('Sitemap', `${sm} lists a URL on another host: ${loc}`);
    else if (!resolves(u.pathname)) err('Sitemap', `${sm} lists a page that does not exist: ${u.pathname}`);
    else {
      const f = path.join(DIST, u.pathname, 'index.html');
      if (fs.existsSync(f) && /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(fs.readFileSync(f, 'utf8'))) err('Sitemap', `${sm} lists a noindex page: ${u.pathname}`);
    }
  }
}

// ---- Freshness of the data (catches a stalled daily update) ----
const posts = fs.readdirSync('src/data/posts').filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join('src/data/posts', f), 'utf8')));
const newest = posts.map((p) => p.date).sort().at(-1);
if (newest && daysAgo(newest) >= 2) err('Freshness', `No new story for ${daysAgo(newest)} days (newest ${newest.slice(0, 10)}). The daily update may have stopped.`);
const postsNoImage = posts.filter((p) => daysAgo(p.date) <= 7 && !p.image && !/<img\s/i.test(p.content || '')).length;
if (postsNoImage) warn('Images', `${postsNoImage} stories from the last 7 days have no photo`);

const jobs = JSON.parse(fs.readFileSync('src/data/jobs.json', 'utf8')).jobs || [];
const openJobs = jobs.filter((j) => !j.deadline || j.deadline >= today);
const staleJobs = jobs.length - openJobs.length;
if (staleJobs) warn('Jobs', `${staleJobs} jobs past their deadline are still in jobs.json (shown as closed; run node scripts/archive-closed-jobs.mjs to move them to jobs-closed.json)`);
if (openJobs.length < 20) warn('Jobs', `Only ${openJobs.length} open jobs listed`);
const newJobs = jobs.filter((j) => j.added && daysAgo(j.added) <= 3).length;
if (!newJobs) warn('Jobs', 'No new jobs added in the last 3 days');

const fundingHtml = JSON.parse(fs.readFileSync('src/data/pages/funding.json', 'utf8')).content || '';
const checked = (fundingHtml.match(/Last checked:\s*([0-9]{1,2} [A-Za-z]+ [0-9]{4})/) || [])[1];
if (checked) { const d = new Date(checked + ' 12:00 UTC').toISOString().slice(0, 10); if (daysAgo(d) > 3) warn('Funding', `Funding page last checked ${checked}`); }

// ---- Report ----
const byArea = (list) => {
  const m = new Map(); for (const [a, msg] of list) { if (!m.has(a)) m.set(a, []); m.get(a).push(msg); } return m;
};
const lines = [`# Devlens site check, ${today}`, '', `${pages.length} pages checked. ${errors.length} errors, ${warnings.length} warnings.`, ''];
for (const [label, list] of [['Errors (broken, fix now)', errors], ['Warnings (worth fixing)', warnings]]) {
  if (!list.length) continue;
  lines.push(`## ${label}`, '');
  for (const [area, msgs] of byArea(list)) {
    lines.push(`**${area}** (${msgs.length})`);
    for (const m of msgs.slice(0, 25)) lines.push(`- ${m}`);
    if (msgs.length > 25) lines.push(`- ...and ${msgs.length - 25} more`);
    lines.push('');
  }
}
if (!errors.length && !warnings.length) lines.push('Everything checked is fine.');
const out = lines.join('\n');
const mdArg = process.argv.indexOf('--md');
if (mdArg > -1) fs.writeFileSync(process.argv[mdArg + 1], out);
console.log(out);
process.exit(errors.length ? 1 : 0);

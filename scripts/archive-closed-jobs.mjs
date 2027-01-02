// Moves closed jobs out of src/data/jobs.json into src/data/jobs-closed.json instead of deleting them.
// A closed job that had its own page keeps that page for ARCHIVE_DAYS after its deadline, as a
// "This job has closed" page (no apply button, no JobPosting data) that points readers to open jobs.
// That keeps visitors from Google who land on an old address, instead of sending them to a 404.
// Run it whenever jobs are updated: node scripts/archive-closed-jobs.mjs
import fs from 'node:fs';

export const ARCHIVE_DAYS = 60;
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date());
const daysAgo = (d) => Math.round((Date.parse(today) - Date.parse(d.slice(0, 10))) / 86400000);
const words = (h) => (typeof h === 'string' ? h.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length : 0);
const hasPage = (j) => words(j.description) >= 60;

const JOBS = 'src/data/jobs.json', ARCHIVE = 'src/data/jobs-closed.json';
const data = JSON.parse(fs.readFileSync(JOBS, 'utf8'));
const archive = fs.existsSync(ARCHIVE) ? JSON.parse(fs.readFileSync(ARCHIVE, 'utf8')) : { jobs: [] };

// A job is closed once its deadline has passed. Jobs with no deadline close 30 days after `added`.
const closedOn = (j) => (j.deadline ? (j.deadline < today ? j.deadline : null) : (j.added && daysAgo(j.added) > 30 ? today : null));

// Remember every employer that has (or had) 3 or more open jobs, so its page at /jobs/employer/<slug>/ stays live later.
const PAGES = 'src/data/employer-pages.json';
const pages = fs.existsSync(PAGES) ? JSON.parse(fs.readFileSync(PAGES, 'utf8')) : {};
// Same slug rule as src/lib/data.js.
const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const counts = {};
for (const j of data.jobs) { const n = j.badge || j.org; if (n) counts[n] = (counts[n] || 0) + 1; }
for (const [n, c] of Object.entries(counts)) if (c >= 3) pages[slugify(n)] ||= n;
fs.writeFileSync(PAGES, JSON.stringify(Object.fromEntries(Object.entries(pages).sort(([a], [b]) => a.localeCompare(b))), null, 1) + '\n');

const keep = [], moved = [];
for (const j of data.jobs) {
  const c = closedOn(j);
  if (!c) { keep.push(j); continue; }
  moved.push(j);
  if (hasPage(j) && !archive.jobs.some((a) => a.url === j.url)) {
    const { featured, ...rest } = j;
    archive.jobs.push({ ...rest, closedOn: c });
  }
}
archive.jobs = archive.jobs.filter((a) => daysAgo(a.closedOn) <= ARCHIVE_DAYS && !keep.some((k) => k.url === a.url));
archive.jobs.sort((a, b) => b.closedOn.localeCompare(a.closedOn));
data.jobs = keep;

if (moved.length) fs.writeFileSync(JOBS, JSON.stringify(data, null, 1) + '\n');
fs.writeFileSync(ARCHIVE, JSON.stringify(archive, null, 1) + '\n');
console.log(`Moved ${moved.length} closed jobs out of jobs.json. Archive now holds ${archive.jobs.length} closed job pages (kept ${ARCHIVE_DAYS} days after closing).`);

// Everything listed on Research & Evidence: the "Latest" table plus research stories not already in it.
// Shared by the Research page and the homepage count, so the two always show the same number.
import { pages, posts, postUrl } from './data.js';

const page = pages.find((p) => p.slug === 'research-evidence');
export const html = page?.content || '';

const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
// "2 Nov 2026" -> 2026-11-02; "Nov 2026" -> 2026-11 (month only).
const toIso = (s) => {
  const d = (s || '').match(/(\d{1,2})\s+([A-Za-z]{3})[A-Za-z]*\.?\s+(\d{4})/);
  if (d && MONTHS[d[2].toLowerCase()]) return `${d[3]}-${String(MONTHS[d[2].toLowerCase()]).padStart(2, '0')}-${d[1].padStart(2, '0')}`;
  const m = (s || '').match(/([A-Za-z]{3})[A-Za-z]*\.?\s+(\d{4})/);
  if (m && MONTHS[m[1].toLowerCase()]) return `${m[2]}-${String(MONTHS[m[1].toLowerCase()]).padStart(2, '0')}`;
  return null;
};
export const text = (h = '') => h.replace(/<[^>]+>/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const norm = (s) => text(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// Split the page into sections by its h2 headings.
const sections = {};
html.split(/<h2[^>]*>/i).slice(1).forEach((chunk) => {
  const [head, ...rest] = chunk.split(/<\/h2>/i);
  sections[text(head).toLowerCase()] = rest.join('</h2>');
});
export const sectionFor = (...names) => Object.entries(sections).find(([k]) => names.some((n) => k.startsWith(n)))?.[1] || '';

const slugFromUrl = (u = '') => u.match(/^\/\d{4}\/\d{2}\/\d{2}\/([^/]+)\/?$/)?.[1] || null;
const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]));

// Read the table: columns matched by header text, so their order can change.
const readTable = (block) => {
  const heads = [...(block.match(/<tr[^>]*>([\s\S]*?)<\/tr>/i)?.[1] || '').matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => text(m[1]).toLowerCase());
  const col = (name) => heads.findIndex((h) => h.startsWith(name));
  const rows = [];
  for (const [, row] of block.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => m[1].trim());
    if (!cells.length) continue;
    const t = cells[col('title')] ?? cells[0];
    const link = t.match(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
    const url = link?.[1] || null;
    const post = postBySlug[slugFromUrl(url)];
    const dateText = text(cells[col('date')] || '');
    rows.push({
      kind: 'report',
      title: link ? link[2] : t,
      url, external: url && !post,
      post,
      org: text(cells[col('organisation')] || cells[col('organization')] || ''),
      dateText, pubIso: toIso(dateText),
      theme: text(cells[col('theme')] || ''),
      sectorText: col('sector') > -1 ? text(cells[col('sector')]) : '',
    });
  }
  return rows;
};

// The same report sometimes appears twice (once linked to our story, once to the original). Keep the first.
const seen = new Set();
export const reports = readTable(sectionFor('latest')).filter((r) => {
  const k = norm(r.title).replace(/\s+\d{4}$/, '');
  if (seen.has(k)) return false;
  seen.add(k); return true;
});
const tableSlugs = new Set(reports.map((r) => r.post?.slug).filter(Boolean));

// Research stories and Devlens Research Summaries not already in the table.
const isSummary = (p) => p.slug.startsWith('devlens-research-summary');
export const stories = posts
  .filter((p) => (p.categories.includes('research') || isSummary(p)) && !tableSlugs.has(p.slug))
  .map((p) => ({ kind: isSummary(p) ? 'summary' : 'story', title: p.title, url: postUrl(p), post: p, org: '', dateText: '', pubIso: null, theme: '', sectorText: '' }));

export const researchCount = reports.length + stories.length;

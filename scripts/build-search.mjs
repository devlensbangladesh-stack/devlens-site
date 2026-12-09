// Builds the site search index (Pagefind) after `astro build`.
// 1. Every page whose <main> carries data-pagefind-body (stories, single jobs, fixed pages).
// 2. Single items from list pages (funding calls, reports, events), read from their
//    <script data-search-items> blocks, so each result links to the exact item.
import * as pagefind from 'pagefind';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = 'dist';
async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'pagefind' && e.name !== 'media') yield* htmlFiles(p); }
    else if (e.name.endsWith('.html')) yield p;
  }
}

const { index, errors } = await pagefind.createIndex({ excerptLength: 26 });
if (!index) throw new Error('Pagefind: ' + errors.join('; '));
const dir = await index.addDirectory({ path: DIST });
if (dir.errors.length) throw new Error('Pagefind: ' + dir.errors.join('; '));

const seen = new Set();
let added = 0;
for await (const file of htmlFiles(DIST)) {
  const html = await readFile(file, 'utf8');
  if (!html.includes('data-search-items')) continue;
  for (const m of html.matchAll(/<script type="application\/json" data-search-items>([\s\S]*?)<\/script>/g)) {
    for (const it of JSON.parse(m[1])) {
      // Devlens stories are already indexed as their own pages.
      if (/^\/\d{4}\/\d{2}\/\d{2}\//.test(it.url) || seen.has(it.url + it.title)) continue;
      seen.add(it.url + it.title);
      const meta = { title: it.title };
      if (it.date) meta.date = it.date.slice(0, 10);
      if (it.deadline) meta.deadline = it.deadline;
      if (it.when) meta.when = it.when;
      if (it.source) meta.source = it.source;
      const r = await index.addCustomRecord({
        url: it.url, content: `${it.title}. ${it.text || ''}`, language: 'en', meta,
        filters: { type: [it.type] }, sort: it.date ? { date: it.date.slice(0, 10) } : undefined,
      });
      if (r.errors.length) throw new Error('Pagefind: ' + r.errors.join('; '));
      added++;
    }
  }
}
await index.writeFiles({ outputPath: join(DIST, 'pagefind') });
console.log(`Search index: ${dir.page_count} pages and ${added} funding, research and event items.`);
await pagefind.close();

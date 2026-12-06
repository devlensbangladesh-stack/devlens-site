// Funding data shared by the Funding page and the homepage funding band.
// The listings live as HTML tables in src/data/pages/funding.json (the daily update edits that file).
import { pages, dhakaToday, daysBetween, jobsData } from './data.js';

const page = pages.find((p) => p.slug === 'funding');
const html = page?.content || '';
const today = dhakaToday();

const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
const toIso = (s) => {
  const m = (s || '').match(/(\d{1,2})\s+([A-Za-z]{3})[A-Za-z]*\.?\s+(\d{4})/);
  const mo = m && MONTHS[m[2].toLowerCase()];
  return mo ? `${m[3]}-${String(mo).padStart(2, '0')}-${m[1].padStart(2, '0')}` : null;
};
const text = (h = '') => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// Split the page into sections by its h2 headings.
const sections = {};
html.split(/<h2[^>]*>/i).slice(1).forEach((chunk) => {
  const [head, ...rest] = chunk.split(/<\/h2>/i);
  sections[text(head).toLowerCase()] = rest.join('</h2>');
});
const sectionFor = (...names) => Object.entries(sections).find(([k]) => names.some((n) => k.startsWith(n)))?.[1] || '';

// Read one table: columns are matched by their header text, so column order can change.
const readTable = (block) => {
  const heads = [...(block.match(/<tr[^>]*>([\s\S]*?)<\/tr>/i)?.[1] || '').matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => text(m[1]).toLowerCase());
  const col = (name) => heads.findIndex((h) => h.startsWith(name));
  const rows = [];
  for (const [, row] of block.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => m[1].trim());
    if (!cells.length) continue;
    const opp = cells[col('opportunity')] ?? cells[0];
    const link = opp.match(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
    const note = opp.match(/<small>([\s\S]*?)<\/small>/i)?.[1] || '';
    const title = link ? link[2] : opp.replace(/<small>[\s\S]*?<\/small>/i, '').replace(/<br\s*\/?>/gi, '').trim();
    const deadlineText = text(cells[col('deadline')] || '');
    rows.push({
      title, url: link?.[1] || null, note,
      funder: cells[col('funder')] || '',
      size: col('size') > -1 ? text(cells[col('size')]) : '',
      deadlineText, deadline: toIso(deadlineText),
      listedStatus: text(cells[col('status')] || '').toUpperCase(),
      sectorText: col('sector') > -1 ? text(cells[col('sector')]) : '',
    });
  }
  return rows;
};

// Type of opportunity, from the wording of the notice.
const TYPES = [
  ['consultancy', 'Consultancy', /\bconsultan(t|cy)\b/i],
  ['tender', 'Tender or RFQ', /\b(RFQ|RFP|LRPS|ITB|tender|request for (quotation|proposal)|bids?\b)/i],
  ['fellowship', 'Fellowship', /\bfellow(s|ship)?\b/i],
  ['prize', 'Award or prize', /\b(award|prize|challenge)\b/i],
  ['grant', 'Grant or call', /./],
];
const typeOf = (o) => {
  const s = `${text(o.title)} ${text(o.note)}`;
  return TYPES.find(([, , re]) => re.test(s));
};

// Sector: the same sectors and colours as the jobs page. An optional "Sector" column in the table
// (sector name or id) decides; otherwise the sector is guessed from keywords, with words in the title
// counting more than words in the note or the funder's name.
const SECTOR_WORDS = {
  'health-nutrition': /\b(health|nutrition|immunis\w*|vaccin\w*|measles|disease|hospital|maternal|medical|mental)\b/gi,
  'humanitarian-rohingya-response': /\b(rohingya|humanitarian|refugees?|emergency response|displaced)\b/gi,
  'gender-equality': /\b(women|woman|girls?|gender|gbv)\b/gi,
  education: /\b(education|schools?|students?|youth|fellows?|fellowship|scholarships?|training|language|universit\w*|learning|journalists?)\b/gi,
  'food-security-agriculture': /\b(food|agricultur\w*|farm\w*|fisher\w*|nutrition|crop)\b/gi,
  'livelihoods-microfinance': /\b(poverty|livelihoods?|income|microfinance|enterprises?|entrepreneur\w*|labour|employment|workers?|migrants?|reintegration|social protection|EPZ)\b/gi,
  'governance-human-rights': /\b(governance|rights|digital|ICT|software|platform|AI|data|justice|democracy|media)\b/gi,
  'climate-disaster-resilience': /\b(climate|resilience|adaptation|disaster|environment\w*|energy|solar|waste|plastic|circular|decarboni\w*|trees?|forests?|ocean|marine|coastal|biodiversity|nature-based|ecosystem|EbA|loss and damage|WASH|water)\b/gi,
  'development-cooperation': /\b(aid|localisation|evaluation|partnership)\b/gi,
};
const SECTORS = jobsData.sectors;
const sectorOf = (o) => {
  const pick = (o.sectorText || '').toLowerCase();
  const named = pick && SECTORS.find((x) => x.id === pick || x.name.toLowerCase() === pick || x.name.toLowerCase().startsWith(pick));
  if (named) return named.id;
  const score = (str, re) => (str.match(re) || []).length;
  let best = 'development-cooperation', top = 0;
  for (const x of SECTORS) {
    const re = SECTOR_WORDS[x.id]; if (!re) continue;
    const n = score(text(o.title), re) * 3 + score(text(o.note), re) + score(text(o.funder), re) * 2;
    if (n > top) { top = n; best = x.id; }
  }
  return best;
};
const sectorById = Object.fromEntries(SECTORS.map((x) => [x.id, x]));

const STATUS = {
  soon: { label: 'Closing soon', cls: 'soon' },
  open: { label: 'Open', cls: 'open' },
  upcoming: { label: 'Upcoming', cls: 'upcoming' },
  rolling: { label: 'Rolling', cls: 'rolling' },
  closed: { label: 'Closed', cls: 'closed' },
};
const statusOf = (o) => {
  if (o.listedStatus === 'UPCOMING') return 'upcoming';
  if (!o.deadline) return o.listedStatus === 'CLOSED' ? 'closed' : 'rolling';
  const n = daysBetween(today, o.deadline);
  if (n < 0) return 'closed';
  return n <= 7 ? 'soon' : 'open';
};

const listed = [...readTable(sectionFor('open')), ...readTable(sectionFor('upcoming'))].map((o) => {
  const [type, typeName] = typeOf(o);
  return { ...o, type, typeName, status: statusOf(o), sector: sectorOf(o) };
});
const live = listed.filter((o) => o.status !== 'closed')
  .sort((a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999'));

const typeCounts = TYPES.map(([id, name]) => ({ id, name, n: live.filter((o) => o.type === id).length })).filter((t) => t.n);

export { html, today, toIso, text, sections, sectionFor, readTable, TYPES, typeOf, SECTORS, sectorOf, sectorById, STATUS, statusOf, listed, live, typeCounts };

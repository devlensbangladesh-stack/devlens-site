// Devlens social cards: the 1200x628 image shared with each post in src/data/social.json.
// Design: the dark green Devlens photo card (owner approved it for all social posts, 9 Dec 2026; replaces the 7 Dec canvas).
// A story post shows the story's photo on the left; jobs, funding and other posts are text cards.
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import tags from '../data/tags.json';

const posts = import.meta.glob('../data/posts/*.json', { eager: true, import: 'default' });
const bySlug = Object.fromEntries(Object.values(posts).map((p) => [p.slug, p]));
const tagName = Object.fromEntries(tags.map((t) => [t.slug, t.name]));
// Credits for every photo Devlens has published, so a fallback photo always carries its own licence line.
const creditBySrc = Object.fromEntries(Object.values(posts).filter((p) => p.image && p.image.src).map((p) => [p.image.src, p.image.credit || '']));

// Every card carries a photo (owner's instruction, 13 Dec 2026). Posts with no story photo (jobs, funding,
// research and other hub posts) use one of these photos Devlens has already published with a licence, picked by
// date so consecutive posts differ. Only add photos that are on the site with a credit; never stock or logos.
const FALLBACK = {
  jobs: ['/media/2026/12/photo-women-garment-workers-quality-check.jpg', '/media/2026/12/photo-motijheel-street-market-traders-dhaka.jpg', '/media/2026/12/photo-sundarbans-fisherman-boat-mangrove-channel.jpg'],
  funding: ['/media/2026/12/photo-village-vegetable-field-meraj.jpg', '/media/2026/12/photo-kurigram-village-market-dusk.jpg', '/media/2026/12/photo-ripe-paddy-field-comilla-farmland.jpg'],
  research: ['/media/2026/12/photo-curzon-hall-university-of-dhaka-2025.jpg', '/media/2026/12/photo-dhaka-university-campus-palm-road.jpg', '/media/2026/12/photo-paddy-field-bagerhat-coastal-soil-salinity.jpg'],
  other: ['/media/2026/12/photo-kurigram-village-market-dusk.jpg', '/media/2026/12/photo-gulistan-road-dhaka-pedestrians.jpg', '/media/2026/12/photo-padma-sandbanks-rajshahi-aerial.jpg'],
};
function fallbackPhoto(kind, date = '') {
  const list = (FALLBACK[kind] || FALLBACK.other).filter((src) => fs.existsSync(path.join(root, 'public', src)) && creditBySrc[src]);
  if (!list.length) return {};
  const day = Math.floor(Date.parse((date || '2026-01-01').slice(0, 10) + 'T00:00:00Z') / 86400000) || 0;
  const src = list[day % list.length];
  return { image: src, credit: creditLine(creditBySrc[src]) };
}

const W = 1200, H = 628;
const C = { green: '#10ad6d', greenDark: '#0c7e4f', ink: '#0e1116', ink2: '#3b4450', muted: '#6b6f76', line: '#e7e7e1', sand: '#f4f4ef' };
const ACCENT = { lead: '#10ad6d', news: '#c2410c', jobs: '#10ad6d', funding: '#b45309', research: '#10ad6d', story: '#10ad6d' };
const PILL = { lead: 'LEAD STORY', news: 'IMPORTANT', jobs: 'JOBS', funding: 'FUNDING', research: 'RESEARCH', story: 'DEVLENS' };

const root = process.cwd();
const font = (pkg, file) => fs.readFileSync(path.join(root, 'node_modules', '@fontsource', pkg, 'files', file));
let fonts;
const getFonts = () => fonts ||= [
  { name: 'Manrope', data: font('manrope', 'manrope-latin-500-normal.woff'), weight: 500, style: 'normal' },
  { name: 'Manrope', data: font('manrope', 'manrope-latin-600-normal.woff'), weight: 600, style: 'normal' },
  { name: 'Manrope', data: font('manrope', 'manrope-latin-700-normal.woff'), weight: 700, style: 'normal' },
  { name: 'Manrope', data: font('manrope', 'manrope-latin-800-normal.woff'), weight: 800, style: 'normal' },
  { name: 'Serif', data: font('source-serif-4', 'source-serif-4-latin-700-normal.woff'), weight: 700, style: 'normal' },
];

const h = (type, style, ...children) => ({ type, props: { style: { display: 'flex', boxSizing: 'border-box', ...style }, children: children.flat().filter((c) => c !== null && c !== false && c !== undefined) } });
const img = (src, style) => ({ type: 'img', props: { src, style } });

const longDate = (d) => new Date(d.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const clean = (s = '') => s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/\s+/g, ' ').trim();
const cut = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '').replace(/[,;:·-]+$/, '') + '…');
// Summaries end on a full sentence where one fits, never mid-word; news cards should not trail off with "…".
const cutSentence = (s, n) => {
  if (s.length <= n) return s;
  const parts = s.match(/[^.!?]+[.!?]+(\s|$)/g) || [];
  let out = '';
  for (const part of parts) { if ((out + part).trim().length > n) break; out += part; }
  return out.trim() || cut(s, n);
};
// Credits read "Photo: <author> / <source>, <licence>" once, with no doubled "Photo: File photo:".
const creditLine = (raw = '') => {
  const t = raw.replace(/^\s*(file\s+)?photo:\s*/i, '').trim();
  if (!t) return '';
  return /^(graphic|illustration|chart)\b/i.test(t) ? t : `Photo: ${t}`;
};
// Labels drop a tag already contained in a wider one ("Nutrition" inside "Health & Nutrition").
const labelFrom = (names) => names.filter((n, i) => !names.some((m, j) => j !== i && m.toLowerCase().includes(n.toLowerCase()) && m.length > n.length))
  .filter((n, i, a) => a.indexOf(n) === i).slice(0, 2)
  .reduce((acc, n) => (!acc ? n : (acc + ' · ' + n).length <= 30 ? acc + ' · ' + n : acc), '');

function photoData(src) {
  if (!src || !src.startsWith('/')) return null;
  const file = path.join(root, 'public', src);
  if (!fs.existsSync(file)) return null;
  const ext = path.extname(file).slice(1).toLowerCase().replace('jpg', 'jpeg');
  if (!['jpeg', 'png'].includes(ext)) return null;
  return `data:image/${ext};base64,${fs.readFileSync(file).toString('base64')}`;
}

// What the card shows for one social.json post. A `card` object on the post overrides any field.
export function cardFor(post) {
  const kind = /-lead-/.test(post.id) ? 'lead' : /-news-/.test(post.id) ? 'news'
    : /\/jobs\//.test(post.url) ? 'jobs' : /\/funding\//.test(post.url) ? 'funding'
    : /\/research-evidence\//.test(post.url) ? 'research' : 'story';
  const m = post.url.match(/\/\d{4}\/\d{2}\/\d{2}\/([^/]+)\/?$/);
  const story = m && bySlug[m[1]];
  const lines = post.text.split('\n').map(clean).filter(Boolean);
  let card;
  if (story) {
    card = {
      label: labelFrom((story.tags || []).filter((t) => tagName[t] && t !== 'national').map((t) => tagName[t].replace(/\s*\([^)]*\)/g, '').trim())),
      headline: story.title,
      summary: story.excerpt || '',
      image: story.image && story.image.src,
      credit: story.image ? creditLine(story.image.credit) : '',
      date: story.date,
    };
  } else {
    // Hub pages: the first line is the headline; listed items (lines with a closing date) go underneath.
    card = {
      label: kind === 'jobs' ? 'NGO, INGO and UN jobs' : kind === 'funding' ? 'Grants and funding calls' : '',
      headline: (lines[0] || 'Devlens Bangladesh').replace(/\.$/, ''),
      items: lines.slice(1).filter((l) => /clos|deadline/i.test(l) && !/^https?:/.test(l)).slice(0, 4),
      date: post.date,
    };
  }
  const out = { kind, accent: ACCENT[kind], pill: PILL[kind], ...card, ...(post.card || {}) };
  if (post.card && post.card.credit) out.credit = creditLine(post.card.credit);
  if (!photoData(out.image)) Object.assign(out, fallbackPhoto(kind === 'lead' || kind === 'news' ? 'other' : kind, out.date || post.date));
  return out;
}

// Card style (owner's instruction, 14 Dec 2026, from the "Big floods could hit Ganges-Brahmaputra basin" reference):
// a white card; a bold sans headline top-left whose lines alternate green and dark grey; a short body under it with
// the key phrases in bold; the photo in a large circle with a thick green ring, cut off by the right edge; and the
// latest full-colour Devlens logo bottom-left with the date and devlensbd.org under it. The photo credit sits small
// at the bottom right. Portrait 1080x1350 is the photo post; landscape 1200x628 is the link preview.
const INK = '#1f2328', GREY = '#4a4f57', BRAND = '#10ad6d', CREDIT = '#7a7f86';
let logo;
const getLogo = () => logo ||= `data:image/png;base64,${fs.readFileSync(path.join(root, 'public/media/2026/12/devlens-logo.png')).toString('base64')}`;

// Rough advance widths (in em) for Manrope ExtraBold, used to break the headline into lines so each line can take
// its own colour. Kept on the wide side; a line that still runs long simply wraps inside its own colour.
const charW = (ch) => (ch === ' ' ? 0.26 : /[iljI.,:;!'|]/.test(ch) ? 0.3 : /[ftr\-]/.test(ch) ? 0.42 : /[mwMW%]/.test(ch) ? 0.92
  : /[A-Z]/.test(ch) ? 0.72 : /[0-9]/.test(ch) ? 0.64 : 0.6);
const textW = (s, size) => [...s].reduce((a, ch) => a + charW(ch), 0) * size;
function breakLines(text, size, width) {
  const out = [];
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const last = out[out.length - 1];
    if (last && textW(last + ' ' + w, size) <= width) out[out.length - 1] = last + ' ' + w;
    else out.push(w);
  }
  return out;
}
// The biggest size (from the list) that sets the headline in at most 3 lines.
function fitHeadline(text, sizes, width) {
  for (const s of sizes) { const lines = breakLines(text, s, width); if (lines.length <= 3) return { size: s, lines }; }
  const s = sizes[sizes.length - 1];
  return { size: s, lines: breakLines(text, s, width) };
}

// Body text: `**bold**` marks key phrases; with no marks, numbers (and the unit after them) are bolded.
const UNIT = /^(crore|lakh|million|billion|percent|per|years?|months?|days?|people|deaths|doctors|times)\b/i;
function bodyWords(text) {
  const marked = /\*\*/.test(text);
  const words = [];
  text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).forEach((part) => {
    const bold = marked && /^\*\*.*\*\*$/.test(part);
    part.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).forEach((w) => words.push([w, bold]));
  });
  if (!marked) words.forEach((wd, i) => {
    const next = words[i + 1] ? words[i + 1][0] : '';
    if (/^\d{1,2}$/.test(wd[0]) && /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/.test(next)) return; // dates stay plain
    if (/\d/.test(wd[0])) wd[1] = true;
    else if (i && /\d/.test(words[i - 1][0]) && UNIT.test(wd[0])) wd[1] = true;
    else if (/^Tk$/i.test(wd[0]) && words[i + 1] && /\d/.test(words[i + 1][0])) wd[1] = true;
  });
  return words;
}

function tree(c, layout = 'landscape') {
  const P = layout === 'portrait';
  const Wd = P ? 1080 : W, Ht = P ? 1350 : H;
  const photo = photoData(c.image);
  const headline = cut(clean(c.headline).replace(/[:;,.]+$/, ''), 90);
  const items = (c.items || []).slice(0, 3);
  const credit = c.credit ? cut(c.credit, P ? 60 : 56) : '';
  const date = c.date ? longDate(c.date) : '';
  const isGraphic = /^graphic/i.test(c.credit || '');

  // Geometry. Portrait: headline across the top, body in a left column, circle bleeding off the right edge.
  const pad = P ? 64 : 44;
  const headW = P ? Wd - pad * 2 : 640;
  const { size, lines } = fitHeadline(headline, P ? [84, 76, 68, 60] : [50, 44, 40, 36], headW);
  const lh = Math.round(size * 1.08);
  const headTop = P ? 70 : 38;
  const headBottom = headTop + lines.length * lh;
  const ring = P ? 24 : 16;
  const circTop = P ? Math.max(headBottom + 44, 300) : 30;
  const D = P ? Math.min(880, Ht - 110 - circTop) : Ht - 30 - 46;
  const circLeft = P ? Wd - D + Math.round(D * 0.2) : Wd - D + Math.round(D * 0.14);
  const bodyTop = headBottom + (P ? 40 : 20);
  const bodyW = P ? Math.min(circLeft - pad - 24, 440) : Math.min(circLeft - pad - 60, 440);
  const bodySize = P ? 36 : 22;
  const logoW = P ? 380 : 210, logoH = Math.round(logoW * 240 / 1108);
  const footH = logoH + (P ? 16 + 34 + 34 : 0);

  const headEl = h('div', { position: 'absolute', left: pad, top: headTop, width: headW, flexDirection: 'column' },
    lines.map((ln, i) => h('div', { color: i % 2 ? GREY : BRAND, fontFamily: 'Manrope', fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -0.5 }, ln)));

  const summary = cutSentence(clean(c.summary || ''), P ? 200 : 170);
  // A listed item keeps its closing date whole: "Who: what" is shortened, " · Closes 17 Dec" never is.
  const fitItem = (t, max) => {
    const m = clean(t).match(/^(.*?)[.,;]?\s*((?:closes|deadline)[^.]*)\.?$/i);
    if (!m) return cut(clean(t), max);
    const tail = ' · ' + m[2].trim();
    return cut(m[1].trim(), Math.max(12, max - tail.length)) + tail;
  };
  const bodyEl = items.length
    ? h('div', { flexDirection: 'column', gap: P ? 18 : 8 },
      items.map((t) => h('div', { fontSize: bodySize - (P ? 4 : 3), color: INK, fontWeight: 600, lineHeight: 1.3, gap: 12, alignItems: 'flex-start' },
        h('div', { width: P ? 12 : 8, height: P ? 12 : 8, borderRadius: 6, background: BRAND, flexShrink: 0, marginTop: P ? 13 : 7 }), fitItem(t, P ? 80 : 84))))
    : summary ? h('div', { flexWrap: 'wrap', fontSize: bodySize, lineHeight: 1.3, color: INK },
      bodyWords(summary).map(([w, b]) => h('span', { fontWeight: b ? 800 : 500, marginRight: Math.round(bodySize * 0.26) }, w))) : null;

  const circle = h('div', { position: 'absolute', left: circLeft, top: circTop, width: D, height: D, borderRadius: D / 2, background: BRAND, padding: ring },
    h('div', { width: D - ring * 2, height: D - ring * 2, borderRadius: (D - ring * 2) / 2, overflow: 'hidden', background: '#dfe7e3' },
      photo ? img(photo, { width: D - ring * 2, height: D - ring * 2, objectFit: isGraphic ? 'contain' : 'cover' }) : null));
  // The green band down the top of the right edge, joining the ring as in the reference.
  const band = h('div', { position: 'absolute', right: 0, top: 0, width: P ? 70 : 44, height: circTop + Math.round(D * 0.3), background: BRAND });

  const foot = h('div', { position: 'absolute', left: pad, bottom: P ? 56 : 26, flexDirection: P ? 'column' : 'row', alignItems: P ? 'flex-start' : 'center', gap: P ? 0 : 18 },
    img(getLogo(), { width: logoW, height: logoH }),
    h('div', { flexDirection: 'column', marginTop: P ? 16 : 0 },
      date ? h('div', { fontSize: P ? 28 : 16, fontWeight: 600, color: GREY }, date) : null,
      h('div', { fontSize: P ? 28 : 16, fontWeight: 800, color: BRAND }, 'devlensbd.org')));
  const creditEl = credit ? h('div', { position: 'absolute', right: P ? 40 : 24, bottom: P ? 30 : 10, fontSize: P ? 20 : 12, fontWeight: 500, color: CREDIT }, credit) : null;

  const bodyBox = bodyEl ? h('div', { position: 'absolute', left: pad, top: bodyTop, width: bodyW, maxHeight: Ht - bodyTop - footH - (P ? 110 : 50), overflow: 'hidden' }, bodyEl) : null;
  return h('div', { position: 'relative', width: Wd, height: Ht, background: '#ffffff', fontFamily: 'Manrope', overflow: 'hidden' },
    band, circle, headEl, bodyBox, foot, creditEl);
}

export async function renderCard(post, layout = 'landscape') {
  const [w, hh] = layout === 'portrait' ? [1080, 1350] : [W, H];
  const svg = await satori(tree(cardFor(post), layout), { width: w, height: hh, fonts: getFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: w } }).render().asPng();
}

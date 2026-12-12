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
const C = { green: '#12b886', greenDark: '#0b8f68', ink: '#0e1116', ink2: '#3b4450', muted: '#6b6f76', line: '#e7e7e1', sand: '#f4f4ef' };
const ACCENT = { lead: '#12b886', news: '#c2410c', jobs: '#12b886', funding: '#b45309', research: '#12b886', story: '#12b886' };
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

// Brand colours and the white logo shared by both card layouts (see the style note above tree()).
const DG = '#0b3d2e', GOLD = '#f2c94c';
let logo;
const getLogo = () => logo ||= `data:image/png;base64,${fs.readFileSync(path.join(root, 'public/media/2026/10/devlens-logo-white.png')).toString('base64')}`;
const KICK = { lead: 'Lead story', news: 'Important', jobs: 'Jobs', funding: 'Funding', story: 'Devlens' };
const CTA = { jobs: 'See all jobs', funding: 'See all calls' };

function headlineWords(text, highlight, size, align = 'left') {
  const hl = (highlight || text.split(/\s+/)[0] || '').trim();
  const lead = hl && text.startsWith(hl) ? hl : '';
  const rest = lead ? text.slice(lead.length).trim() : text;
  const words = [...(lead ? lead.split(/\s+/).map((w) => [w, GOLD]) : []), ...rest.split(/\s+/).filter(Boolean).map((w) => [w, '#fff'])];
  return h('div', { flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', fontFamily: 'Serif', fontSize: size, lineHeight: 1.1, fontWeight: 700, letterSpacing: -0.5 },
    words.map(([w, color]) => h('span', { color, marginRight: Math.round(size * 0.21) }, w)));
}

// Card style (owner's instruction, 13 Dec 2026, from a news-outlet reference card): a dark green grain background,
// the white Devlens logo centred at the top, the kind pill, a large centred white serif headline (first word or
// `card.highlight` in gold), a short green rule, the photo set in a light sand mat, and a bottom line with
// devlensbd.org and the date on the left and the photo credit on the right. No summary on the card: the caption
// carries the detail. Portrait 1080x1350 is the photo post; landscape 1200x628 is the link preview.
const SAND = '#f4f1e8';
const grain = {};
const getGrain = (k) => grain[k] ||= `data:image/jpeg;base64,${fs.readFileSync(path.join(root, `public/media/brand/card-grain-${k}.jpg`)).toString('base64')}`;

function tree(c, layout = 'landscape') {
  const P = layout === 'portrait';
  const Wd = P ? 1080 : W, Ht = P ? 1350 : H;
  const photo = photoData(c.image);
  const headline = cut(clean(c.headline).replace(/[:;,.]+$/, ''), P ? 100 : 90);
  const n = headline.length;
  const items = (c.items || []).slice(0, 3);
  const kick = cut(c.label || KICK[c.kind] || 'Devlens', 40);
  const credit = c.credit ? cut(c.credit, P ? 62 : 58) : '';
  const date = c.date ? longDate(c.date) : '';
  const bgStyle = { backgroundColor: '#0b3d2e', backgroundImage: `url(${getGrain(P ? 'portrait' : 'landscape')})`, backgroundSize: `${Wd}px ${Ht}px` };
  const pill = h('div', { background: C.green, color: C.ink, fontSize: P ? 20 : 14, fontWeight: 800, letterSpacing: 1.6, textTransform: 'uppercase', padding: P ? '8px 18px' : '5px 12px', borderRadius: 999 }, kick);
  const rule = h('div', { width: P ? 120 : 84, height: P ? 7 : 5, background: C.green, borderRadius: 2 });
  // A listed item keeps its closing date whole: "Who: what" is shortened, " · Closes 17 Dec" never is.
  const fitItem = (t, max) => {
    const m = clean(t).match(/^(.*?)[.,;]?\s*((?:closes|deadline)[^.]*)\.?$/i);
    if (!m) return cut(clean(t), max);
    const tail = ' · ' + m[2].trim();
    return cut(m[1].trim(), Math.max(12, max - tail.length)) + tail;
  };
  const itemList = items.length ? h('div', { flexDirection: 'column', gap: P ? 12 : 7, alignItems: 'flex-start' },
    items.map((t) => h('div', { fontSize: P ? 24 : 16, color: '#e7f4ef', fontWeight: 600, alignItems: 'center', gap: 12 },
      h('div', { width: 8, height: 8, borderRadius: 4, background: GOLD, flexShrink: 0 }), fitItem(t, P ? 66 : 52)))) : null;
  const domain = h('div', { alignItems: 'center', gap: 14 },
    h('div', { fontSize: P ? 26 : 18, fontWeight: 800, color: C.green }, 'devlensbd.org'),
    date ? h('div', { width: 2, height: P ? 22 : 16, background: 'rgba(255,255,255,0.35)' }) : null,
    date ? h('div', { fontSize: P ? 24 : 16, fontWeight: 600, color: '#cfe3db' }, date) : null);
  const creditEl = credit ? h('div', { fontSize: P ? 18 : 12, fontWeight: 500, color: '#b9d3c9' }, credit) : null;
  const mat = (w, hh) => h('div', { width: w, height: hh, background: SAND, padding: P ? 16 : 12, flexShrink: 0, boxShadow: '0 12px 30px rgba(0,0,0,0.35)' },
    photo ? img(photo, { width: w - (P ? 32 : 24), height: hh - (P ? 32 : 24), objectFit: /^graphic/i.test(c.credit || '') ? 'contain' : 'cover' }) : null);

  if (P) {
    const size = n <= 40 ? 84 : n <= 65 ? 72 : 62;
    // Estimate how many lines the centred headline takes, so the photo sits just under the rule (or the list).
    const lines = Math.max(1, Math.ceil((n * size * 0.56) / (Wd - 160)));
    const textBottom = 64 + 73 + 40 + 40 + 22 + Math.round(lines * size * 1.1) + 30 + 7 + (items.length ? 26 + items.length * 41 : 0);
    const top = h('div', { flexDirection: 'column', alignItems: 'center', width: Wd, padding: '64px 70px 0', gap: 0 },
      img(getLogo(), { width: 250, height: 73 }),
      h('div', { marginTop: 40 }, pill),
      h('div', { marginTop: 22, width: Wd - 140, justifyContent: 'center' }, headlineWords(headline, c.highlight, size, 'center')),
      h('div', { marginTop: 30 }, rule),
      itemList ? h('div', { marginTop: 26 }, itemList) : null);
    const bottom = h('div', { position: 'absolute', left: 54, right: 54, bottom: 34, justifyContent: 'space-between', alignItems: 'center' }, domain, creditEl);
    const matTop = Math.min(Math.max(textBottom + 54, 520), 800);
    return h('div', { position: 'relative', width: Wd, height: Ht, ...bgStyle, fontFamily: 'Manrope', flexDirection: 'column' },
      top,
      h('div', { position: 'absolute', left: 54, top: matTop }, mat(Wd - 108, Ht - matTop - 110)),
      bottom);
  }
  const size = n <= 40 ? 50 : n <= 65 ? 42 : 36;
  const left = h('div', { flexDirection: 'column', width: 640, height: Ht, padding: '44px 48px 36px' },
    img(getLogo(), { width: 164, height: 48 }),
    h('div', { marginTop: 26 }, pill),
    h('div', { marginTop: 14 }, headlineWords(headline, c.highlight, size, 'left')),
    h('div', { marginTop: 20 }, rule),
    itemList ? h('div', { marginTop: 18 }, itemList) : null,
    h('div', { marginTop: 'auto' }, domain));
  const right = h('div', { flexDirection: 'column', width: Wd - 640, height: Ht, padding: '40px 40px 30px 0', gap: 12 },
    mat(Wd - 680, Ht - 104), creditEl ? h('div', { justifyContent: 'flex-end' }, creditEl) : null);
  return h('div', { position: 'relative', width: Wd, height: Ht, ...bgStyle, fontFamily: 'Manrope' }, left, right);
}

export async function renderCard(post, layout = 'landscape') {
  const [w, hh] = layout === 'portrait' ? [1080, 1350] : [W, H];
  const svg = await satori(tree(cardFor(post), layout), { width: w, height: hh, fonts: getFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: w } }).render().asPng();
}

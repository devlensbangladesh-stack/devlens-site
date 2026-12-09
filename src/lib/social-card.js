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

const W = 1200, H = 628;
const C = { green: '#12b886', greenDark: '#0b8f68', ink: '#0e1116', ink2: '#3b4450', muted: '#6b6f76', line: '#e7e7e1', sand: '#f4f4ef' };
const ACCENT = { lead: '#12b886', news: '#c2410c', jobs: '#12b886', funding: '#b45309', story: '#12b886' };
const PILL = { lead: 'LEAD STORY', news: 'IMPORTANT', jobs: 'JOBS', funding: 'FUNDING', story: 'DEVLENS' };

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

const h = (type, style, ...children) => ({ type, props: { style: { display: 'flex', ...style }, children: children.flat().filter((c) => c !== null && c !== false && c !== undefined) } });
const img = (src, style) => ({ type: 'img', props: { src, style } });

const longDate = (d) => new Date(d.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const clean = (s = '') => s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/\s+/g, ' ').trim();
const cut = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');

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
    : /\/jobs\//.test(post.url) ? 'jobs' : /\/funding\//.test(post.url) ? 'funding' : 'story';
  const m = post.url.match(/\/\d{4}\/\d{2}\/\d{2}\/([^/]+)\/?$/);
  const story = m && bySlug[m[1]];
  const lines = post.text.split('\n').map(clean).filter(Boolean);
  let card;
  if (story) {
    card = {
      label: (story.tags || []).filter((t) => tagName[t] && t !== 'national').slice(0, 2).map((t) => tagName[t].replace(/\s*\([^)]*\)/g, '')).join(' · '),
      headline: story.title,
      summary: story.excerpt || '',
      image: story.image && story.image.src,
      credit: story.image && story.image.credit ? `Photo: ${story.image.credit}` : '',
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
  return { kind, accent: ACCENT[kind], pill: PILL[kind], ...card, ...(post.card || {}) };
}

// Card style (owner approved 9 Dec 2026, from the "NGOAB goes digital" card): a dark green panel with the white
// Devlens logo, the date, a green kind pill, a big white serif headline with its first word (or `card.highlight`)
// in gold, and a short summary; the story photo beside it (landscape) or under it (portrait); a green bar at the
// bottom with devlensbd.org and a call to read on. Landscape 1200x628 is the link-preview card in the feeds;
// portrait 1080x1350 is for photo posts (/social/cards/portrait/<id>.png).
const DG = '#0b3d2e', GOLD = '#f2c94c';
let logo;
const getLogo = () => logo ||= `data:image/png;base64,${fs.readFileSync(path.join(root, 'public/media/2026/10/devlens-logo-white.png')).toString('base64')}`;
const KICK = { lead: 'Lead story', news: 'Important', jobs: 'Jobs', funding: 'Funding', story: 'Devlens' };
const CTA = { jobs: 'See all jobs', funding: 'See all calls' };

function headlineWords(text, highlight, size) {
  const hl = (highlight || text.split(/\s+/)[0] || '').trim();
  const lead = hl && text.startsWith(hl) ? hl : '';
  const rest = lead ? text.slice(lead.length).trim() : text;
  const words = [...(lead ? lead.split(/\s+/).map((w) => [w, GOLD]) : []), ...rest.split(/\s+/).filter(Boolean).map((w) => [w, '#fff'])];
  return h('div', { flexWrap: 'wrap', fontFamily: 'Serif', fontSize: size, lineHeight: 1.08, fontWeight: 700, letterSpacing: -0.5 },
    words.map(([w, color]) => h('span', { color, marginRight: Math.round(size * 0.21) }, w)));
}

function tree(c, layout = 'landscape') {
  const P = layout === 'portrait';
  const Wd = P ? 1080 : W, Ht = P ? 1350 : H;
  const photo = photoData(c.image);
  const bar = P ? 110 : 78;
  const headline = cut(clean(c.headline), P ? 110 : 100);
  const n = headline.length;
  const panelW = P || !photo ? Wd : 660;
  const panelH = P && photo ? 600 : Ht - bar;
  const size = P ? (n <= 22 ? 100 : n <= 45 ? 76 : n <= 75 ? 60 : 50)
    : photo ? (n <= 22 ? 70 : n <= 45 ? 52 : n <= 75 ? 42 : 36)
    : (n <= 30 ? 76 : n <= 60 ? 58 : 46);
  const pad = P ? 64 : 44;
  const kick = c.label || KICK[c.kind] || 'Devlens';
  const padTop = P ? 56 : 36;
  const panel = h('div', { width: panelW - 2 * pad, height: panelH - padTop, flexShrink: 0, background: DG, flexDirection: 'column', padding: `${padTop}px ${pad}px 0`, overflow: 'hidden' },
    h('div', { justifyContent: 'space-between', alignItems: 'flex-start' },
      img(getLogo(), { width: P ? 240 : 168, height: P ? 70 : 49 }),
      h('div', { flexDirection: 'column', alignItems: 'flex-end', color: '#d6efe6', fontSize: P ? 27 : 18, fontWeight: 700, letterSpacing: 0.5 },
        c.date ? longDate(c.date).toUpperCase() : '')),
    h('div', { marginTop: P ? 52 : 26, marginBottom: P ? 16 : 12 },
      h('div', { background: C.green, color: C.ink, fontSize: P ? 22 : 15, fontWeight: 800, letterSpacing: 1.6, textTransform: 'uppercase', padding: P ? '9px 18px' : '6px 13px', borderRadius: 999 }, cut(kick, 40))),
    headlineWords(headline, c.highlight, size),
    c.summary && n <= 75 ? h('div', { marginTop: P ? 22 : 14, color: '#e7f4ef', fontSize: P ? 30 : 19, lineHeight: 1.32, fontWeight: 600 }, cut(clean(c.summary), P ? (n <= 45 ? 100 : 85) : (photo ? 110 : 170))) : null,
    c.items && c.items.length ? h('div', { flexDirection: 'column', gap: P ? 14 : 8, marginTop: P ? 28 : 16 },
      c.items.map((t) => h('div', { fontSize: P ? 26 : 20, color: '#e7f4ef', fontWeight: 600, alignItems: 'center', gap: 12 },
        h('div', { width: P ? 12 : 9, height: P ? 12 : 9, borderRadius: 6, background: GOLD, flexShrink: 0 }), cut(clean(t), P ? 72 : 85)))) : null);
  const credit = c.credit ? h('div', { position: 'absolute', right: 14, bottom: 12, fontSize: P ? 17 : 12, fontWeight: 500, color: '#fff', background: 'rgba(14,17,22,0.55)', padding: '3px 9px', borderRadius: 6 }, cut(c.credit, 70)) : null;
  const photoBox = photo ? h('div', { position: 'relative', width: P ? Wd : Wd - panelW, height: P ? Ht - bar - panelH : Ht - bar, background: C.ink },
    img(photo, { width: P ? Wd : Wd - panelW, height: P ? Ht - bar - panelH : Ht - bar, objectFit: 'cover' }), credit) : null;
  const footer = h('div', { position: 'absolute', left: 0, bottom: 0, width: Wd - 2 * pad, height: bar, background: C.green, alignItems: 'center', justifyContent: 'space-between', padding: `0 ${pad}px` },
    h('div', { fontSize: P ? 40 : 28, fontWeight: 800, color: C.ink }, 'devlensbd.org'),
    h('div', { fontSize: P ? 26 : 19, fontWeight: 700, color: C.ink }, CTA[c.kind] || 'Read the full story'));
  return h('div', { position: 'relative', width: Wd, height: Ht, background: DG, fontFamily: 'Manrope', flexDirection: P ? 'column' : 'row' },
    panel, photoBox, footer);
}

export async function renderCard(post, layout = 'landscape') {
  const [w, hh] = layout === 'portrait' ? [1080, 1350] : [W, H];
  const svg = await satori(tree(cardFor(post), layout), { width: w, height: hh, fonts: getFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: w } }).render().asPng();
}

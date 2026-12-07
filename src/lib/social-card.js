// Devlens social cards: the 1200x628 image shared with each post in src/data/social.json.
// Design: the "Devlens social photo card" canvas (owner approved it for all social posts, 7 Dec 2026).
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

function tree(c) {
  const accent = c.accent;
  const photo = photoData(c.image);
  const brand = h('div', { alignItems: 'center', gap: 12 },
    h('div', { width: 44, height: 44, borderRadius: 10, background: accent, alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 800, color: C.ink }, 'd'),
    h('div', { fontSize: 22, fontWeight: 800, color: C.ink }, 'Devlens Bangladesh'));
  const pill = h('div', { background: C.ink, color: '#fff', fontSize: 16, fontWeight: 700, padding: '9px 16px', borderRadius: 999, letterSpacing: 0.5 }, c.pill);
  const headSize = photo ? (c.headline.length > 80 ? 36 : 44) : (c.headline.length > 70 ? 44 : 52);
  const textCol = h('div', { flex: 1, minWidth: 0, flexDirection: 'column', gap: 16, padding: photo ? '44px 52px 40px' : '52px 64px 44px' },
    h('div', { alignItems: 'center', justifyContent: 'space-between' }, brand, pill),
    c.label ? h('div', { marginTop: 12, fontSize: 18, fontWeight: 700, color: c.kind === 'funding' ? '#b45309' : c.kind === 'news' ? '#c2410c' : C.greenDark, letterSpacing: 1, textTransform: 'uppercase' }, c.label) : null,
    h('div', { fontFamily: 'Serif', fontSize: headSize, lineHeight: 1.14, fontWeight: 700, color: C.ink, marginTop: c.label ? 0 : 12 }, cut(c.headline, 120)),
    c.summary ? h('div', { fontSize: 21, lineHeight: 1.45, color: C.ink2, fontWeight: 500 }, cut(clean(c.summary), photo ? 150 : 200)) : null,
    c.items && c.items.length ? h('div', { flexDirection: 'column', gap: 8, marginTop: 4 },
      c.items.map((t) => h('div', { fontSize: 21, color: C.ink2, fontWeight: 500, alignItems: 'center', gap: 12 },
        h('div', { width: 8, height: 8, borderRadius: 4, background: accent, flexShrink: 0 }), cut(t, 95)))) : null,
    h('div', { marginTop: 'auto', alignItems: 'center', justifyContent: 'space-between', borderTop: `2px solid ${C.line}`, paddingTop: 18 },
      h('div', { fontSize: 22, fontWeight: 800, color: C.ink }, 'devlensbd.org'),
      h('div', { fontSize: 18, fontWeight: 700, color: C.muted }, c.date ? longDate(c.date) : '')));
  if (!photo) {
    return h('div', { width: W, height: H, background: '#fff', fontFamily: 'Manrope' },
      h('div', { width: 16, height: H, background: accent }), textCol);
  }
  return h('div', { width: W, height: H, background: '#fff', fontFamily: 'Manrope' },
    h('div', { position: 'relative', width: 500, height: H, flexShrink: 0, background: C.ink, borderRight: `10px solid ${accent}` },
      img(photo, { width: 490, height: H, objectFit: 'cover' }),
      c.credit ? h('div', { position: 'absolute', bottom: 12, left: 14, right: 14, fontSize: 12, fontWeight: 500, color: '#fff', background: 'rgba(14,17,22,0.7)', padding: '4px 8px', borderRadius: 6 }, cut(c.credit, 80)) : null),
    textCol);
}

export async function renderCard(post) {
  const svg = await satori(tree(cardFor(post)), { width: W, height: H, fonts: getFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
}

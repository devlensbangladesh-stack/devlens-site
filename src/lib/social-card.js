// Devlens social cards: the 1200x628 image shared with each post in src/data/social.json.
// Design: the dark green Devlens photo card (owner approved it for all social posts, 9 Dec 2026; replaces the 7 Dec canvas).
// A story post shows the story's photo on the left; jobs, funding and other posts are text cards.
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import tags from '../data/tags.json';
import photoFocus from '../data/photo-focus.json';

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

const W = 1200, H = 628, SQ = 1080;
const C = { green: '#10ad6d', greenDark: '#0c7e4f', ink: '#0e1116', ink2: '#3b4450', muted: '#6b6f76', line: '#e7e7e1', sand: '#f4f4ef' };
const ACCENT = { lead: '#10ad6d', news: '#c2410c', jobs: '#10ad6d', funding: '#b45309', research: '#10ad6d', story: '#10ad6d' };
const PILL = { lead: 'LEAD STORY', news: 'IMPORTANT', jobs: 'JOBS', funding: 'FUNDING', research: 'RESEARCH', story: 'DEVLENS' };

const root = process.cwd();
const font = (pkg, file) => fs.readFileSync(path.join(root, 'node_modules', '@fontsource', pkg, 'files', file));
let fonts;
const getFonts = () => fonts ||= [
  { name: 'Manrope', data: font('manrope', 'manrope-latin-400-normal.woff'), weight: 400, style: 'normal' },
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

function photoFile(src) {
  if (!src || !src.startsWith('/')) return null;
  const file = path.join(root, 'public', src);
  return fs.existsSync(file) && /\.(jpe?g|png)$/i.test(file) ? file : null;
}
const asData = (buf) => `data:image/jpeg;base64,${buf.toString('base64')}`;

// The photo cut to the part of the circle that shows on the card (w x h), with its subject in the middle of that part.
// The subject is a [x, y] point, each 0 to 1 from the photo's top left: `card.focus` on the post, else the photo's
// entry in src/data/photo-focus.json, else the centre. The cut never runs past the edge of the photo.
const AIM = [0.53, 0.52]; // middle of the visible part of the circle, whose top-left corner is rounded off
async function photoCrop(file, focus, w, h) {
  const m = await sharp(file).metadata();
  const scale = Math.max(w / m.width, h / m.height);
  const rw = Math.max(w, Math.round(m.width * scale)), rh = Math.max(h, Math.round(m.height * scale));
  const at = (f, full, view, aim) => Math.round(Math.min(Math.max(f * full - aim * view, 0), full - view));
  const buf = await sharp(file).resize(rw, rh, { fit: 'fill' })
    .extract({ left: at(focus[0], rw, w, AIM[0]), top: at(focus[1], rh, h, AIM[1]), width: w, height: h })
    .flatten({ background: '#ffffff' }).jpeg({ quality: 90 }).toBuffer();
  return asData(buf);
}

// A hub post's first line can run long on LinkedIn ("..., each checked against the employer's own page"):
// the card keeps the part before the first comma when the whole line is too long for three lines.
const hubHeadline = (t) => { const s = t.replace(/\.$/, ''); const m = s.length > 62 && s.match(/,\s+(?=[a-z])/); return m ? s.slice(0, m.index) : s; };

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
      headline: hubHeadline(lines[0] || 'Devlens Bangladesh'),
      items: lines.slice(1).filter((l) => /\b(closes|closing on|deadline)\b/i.test(l) && !/closing soon\s*:?\s*$/i.test(l) && !/^https?:/.test(l)).slice(0, 4),
      date: post.date,
    };
  }
  const out = { kind, accent: ACCENT[kind], pill: PILL[kind], ...card, ...(post.card || {}) };
  if (post.card && post.card.credit) out.credit = creditLine(post.card.credit);
  if (!photoFile(out.image)) Object.assign(out, fallbackPhoto(kind === 'lead' || kind === 'news' ? 'other' : kind, out.date || post.date));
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
    // Punctuation straight after a bold phrase stays joined to it ("10 districts." not "10 districts .").
    const lead = !bold && words.length ? part.match(/^[.,;:!?)%]+(?=\s|$)/) : null;
    if (lead) words[words.length - 1][0] += lead[0];
    (lead ? part.slice(lead[0].length) : part).replace(/\*\*/g, '').split(/\s+/).filter(Boolean).forEach((w) => words.push([w, bold]));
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

// DevLens Year in Review card (owner's instruction, 23 Dec 2026): used only for that series, set with
// `card.theme: "year-review"`. Dark green ground, gold "2026", a full-width photo and up to three key figures
// (`card.stats`: [["1,484", "deaths ..."], ...]); `card.sector` names the report. Never use it for other posts.
const YR = { dark: '#081812', deep: '#065A38', green: '#0FA968', gold: '#F2C94C', mist: '#F6FBF8' };
let logoDark;
const getLogoDark = () => logoDark ||= `data:image/png;base64,${fs.readFileSync(path.join(root, 'public/media/2026/12/devlens-logo-on-dark.png')).toString('base64')}`;
async function yearReviewTree(c, layout) {
  const P = layout === 'portrait';
  const Wd = P ? SQ : W, Ht = P ? SQ : H, pad = P ? 60 : 44;
  const box = P ? { left: 0, top: 342, width: Wd, height: 330 } : { left: 700, top: 0, width: 500, height: Ht };
  const file = photoFile(c.image);
  const photo = file && img(await photoCrop(file, c.focus || photoFocus[c.image] || [0.5, 0.5], box.width, box.height), { position: 'absolute', ...box });
  const credit = c.credit ? cut(c.credit, 100) : '';
  const abs = (style, ...kids) => h('div', { position: 'absolute', ...style }, ...kids);
  const t = (size, color, weight, text, extra = {}) => h('div', { fontSize: size, color, fontWeight: weight, lineHeight: 1.1, ...extra }, text);
  const lockup = abs({ left: pad - (P ? 8 : 4), top: P ? 128 : 116, alignItems: 'center' },
    t(P ? 212 : 132, YR.gold, 800, '2026', { lineHeight: 0.9, letterSpacing: P ? -10 : -6 }),
    h('div', { flexDirection: 'column', marginLeft: P ? 40 : 26, paddingLeft: P ? 32 : 22, borderLeft: `${P ? 6 : 4}px solid ${YR.green}` },
      ['DevLens', 'Year in', 'Review'].map((x) => t(P ? 58 : 37, YR.mist, 700, x, { fontFamily: 'Serif', lineHeight: 1.08 }))));
  const sector = c.sector ? abs(P ? { left: pad, top: box.top + box.height - 34 } : { left: pad, top: 278 },
    h('div', { background: YR.gold, color: YR.dark, fontSize: P ? 30 : 20, fontWeight: 800, padding: P ? '14px 26px' : '8px 16px', borderRadius: 8, lineHeight: 1.1 }, c.sector)) : null;
  const headline = abs({ left: pad, top: P ? 734 : 334, width: P ? Wd - pad * 2 : 610 },
    t(P ? 47 : 34, '#FFFFFF', 700, c.headline, { fontFamily: 'Serif', lineHeight: 1.16, letterSpacing: -0.4 }));
  const stats = abs({ left: pad, top: P ? 868 : 440, width: P ? Wd - pad * 2 : 610, gap: P ? 30 : 18 },
    (c.stats || []).slice(0, 3).map(([v, l]) => h('div', { flexDirection: 'column', flex: 1, borderTop: `${P ? 4 : 3}px solid ${YR.green}`, paddingTop: P ? 12 : 8 },
      t(P ? 50 : 32, YR.gold, 800, v, { letterSpacing: -1 }), t(P ? 22 : 15, YR.mist, 500, l, { lineHeight: 1.3, marginTop: 4 }))));
  return h('div', { position: 'relative', width: Wd, height: Ht, background: YR.dark, fontFamily: 'Manrope', overflow: 'hidden' },
    photo, P ? null : abs({ left: 700, top: 0, width: 8, height: Ht, background: YR.gold }),
    P ? abs({ left: 0, top: 0, width: Wd, height: 14, background: YR.gold }) : null,
    abs({ left: pad, top: P ? 46 : 36 }, img(getLogoDark(), P ? { width: 254, height: 60 } : { width: 203, height: 48 })),
    P ? abs({ right: pad, top: 60 }, t(26, YR.mist, 700, 'www.devlensbd.org')) : null,
    lockup, sector, headline, stats,
    abs({ left: pad, bottom: P ? 24 : 18 }, t(P ? 17 : 12, '#a9beb3', 500, [P ? '' : 'devlensbd.org', credit].filter(Boolean).join('  |  '))));
}

async function tree(c, layout = 'landscape') {
  if (c.theme === 'year-review') return yearReviewTree(c, layout);
  const P = layout === 'portrait'; // the photo-post card: square 1080x1080 since 15 Dec 2026 (route name kept for Make.com)
  const Wd = P ? SQ : W, Ht = P ? SQ : H;
  const headline = cut(clean(c.headline).replace(/[:;,.]+$/, ''), 90);
  const items = (c.items || []).slice(0, 3);
  const credit = c.credit ? cut(c.credit, P ? 64 : 56) : '';
  const date = c.date ? longDate(c.date) : '';
  const isGraphic = /^graphic/i.test(c.credit || '');

  // Geometry. Square: headline across the top; short body in a narrow left column; a large ringed photo circle
  // low right, cut off by the right and bottom edges; a green bar down the right edge meets the ring so the two
  // read as the "d" of the logo; logo, date and web address bottom left.
  const pad = P ? 62 : 44;
  const barW = P ? 92 : 44;
  const headW = P ? Wd - pad - barW - 28 : 640;
  const { size, lines } = fitHeadline(headline, P ? [70, 64, 58, 54] : [50, 44, 40, 36], headW);
  const lh = Math.round(size * 1.12);
  const headTop = P ? 52 : 38;
  const headBottom = headTop + lines.length * lh;
  const ring = P ? 24 : 16;
  const D = P ? 900 : Ht - 30 - 46;
  const circTop = P ? Math.max(headBottom + 46, 300) : 30;
  const circLeft = P ? 392 : Wd - D + Math.round(D * 0.14);
  const bodyTop = headBottom + (P ? 44 : 20);
  const bodyW = P ? circLeft - pad - 26 : Math.min(circLeft - pad - 60, 440);
  const bodyLh = 1.4;
  const logoW = P ? 268 : 210, logoH = Math.round(logoW * 240 / 1108);
  const footBottom = P ? 46 : 26;
  const footH = P ? logoH + 12 + 30 * 2 : logoH;
  const bodyAvail = Ht - footBottom - footH - 36 - bodyTop;
  // Square card: the summary steps down from 31 to 27 px until it fits whole above the logo (estimated with a
  // generous wrap factor), then is cut on a whole sentence only if it still cannot fit.
  const rawSummary = clean(c.summary || '');
  // Count wrapped lines the way satori breaks them: at spaces and after hyphens, regular weight about 0.9 of the
  // ExtraBold widths used for headlines.
  const wrapCount = (text, sz) => {
    let n = 1, x = 0;
    const space = Math.round(sz * 0.26);
    for (const word of text.split(/\s+/).filter(Boolean)) {
      const w = textW(word.replace(/\*/g, ""), sz) * 1.0;
      if (w > bodyW) {
        // Satori sets each word as its own box: a word wider than the column breaks at its hyphens on lines of its
        // own, and the next word starts a fresh line.
        let lines = 1, lx = 0;
        for (const part of word.split(/(?<=-)/)) { const pw = textW(part.replace(/\*/g, ""), sz) * 1.0; if (lx > 0 && lx + pw > bodyW) { lines += 1; lx = pw; } else lx += pw; }
        n += (x > 0 ? 1 : 0) + lines - 1 + 1; x = 0;
        continue;
      }
      if (x > 0 && x + w > bodyW) { n += 1; x = w + space; } else x += w + space;
    }
    return x === 0 ? n - 1 : n;
  };
  // Widths are measured on the wide side, so the estimate matches or overshoots what satori sets.
  const fits = (text, sz) => wrapCount(text, sz) * sz * bodyLh <= bodyAvail;
  const bodySize = !P ? 22 : [31, 29, 27].find((sz) => fits(rawSummary, sz)) || 27;
  // If it still does not fit at 27 px, drop whole sentences from the end (or, for one long sentence, words).
  let summary = P ? rawSummary : cutSentence(rawSummary, 170);
  for (let n = rawSummary.length; P && n > 40 && !fits(summary, bodySize); n -= 10) summary = cutSentence(rawSummary, n);

  const headEl = h('div', { position: 'absolute', left: pad, top: headTop, width: headW, flexDirection: 'column' },
    lines.map((ln, i) => h('div', { color: i % 2 ? GREY : BRAND, fontFamily: 'Manrope', fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: -0.6 }, ln)));

  // A listed item keeps its closing date whole: "Who: what" is shortened, " · Closes 17 Dec" never is.
  const fitItem = (t, max) => {
    const m = clean(t).match(/^(.*?)[.,;]?\s*((?:closes|deadline)[^.]*)\.?$/i);
    if (!m) return cut(clean(t), max);
    const tail = ' · ' + m[2].trim();
    return cut(m[1].trim(), Math.max(12, max - tail.length)) + tail;
  };
  const bodyEl = items.length
    ? h('div', { flexDirection: 'column', gap: P ? 16 : 8 },
      items.map((t) => h('div', { fontSize: bodySize - (P ? 5 : 3), color: INK, fontWeight: 600, lineHeight: 1.28, gap: 10, alignItems: 'flex-start' },
        h('div', { width: P ? 11 : 8, height: P ? 11 : 8, borderRadius: 6, background: BRAND, flexShrink: 0, marginTop: P ? 11 : 7 }), fitItem(t, P ? 76 : 84))))
    : summary ? h('div', { flexWrap: 'wrap', fontSize: bodySize, lineHeight: bodyLh, color: INK },
      bodyWords(summary).map(([w, b]) => h('span', { fontWeight: b ? 800 : 400, marginRight: Math.round(bodySize * 0.26) }, w))) : null;

  const inner = D - ring * 2;
  // Only the part of the circle inside the card is seen: the photo fills exactly that part, so nothing is lost off
  // the edge. A graphic is shown whole instead, inside the widest part of it.
  const viewW = Math.min(inner, Wd - circLeft - ring), viewH = Math.min(inner, Ht - circTop - ring);
  const file = photoFile(c.image);
  let photoEl = null;
  if (file && isGraphic) {
    const m = await sharp(file).metadata();
    const gw = Math.round(viewW - inner * 0.07 - 24), gh = Math.round(gw * m.height / m.width);
    const g = asData(await sharp(file).resize(gw * 2).flatten({ background: '#ffffff' }).jpeg({ quality: 92 }).toBuffer());
    photoEl = img(g, { position: 'absolute', left: Math.round(inner * 0.07), top: Math.round((inner - gh) / 2), width: gw, height: gh });
  } else if (file) {
    photoEl = img(await photoCrop(file, c.focus || photoFocus[c.image] || [0.5, 0.5], viewW, viewH), { position: 'absolute', left: 0, top: 0, width: viewW, height: viewH });
  }
  const creditInside = P && credit && !isGraphic;
  const circle = h('div', { position: 'absolute', left: circLeft, top: circTop, width: D, height: D, borderRadius: D / 2, background: BRAND, padding: ring },
    h('div', { width: inner, height: inner, borderRadius: inner / 2, position: 'relative', overflow: 'hidden', background: '#dfe7e3' }, photoEl));
  // The bar runs from the top of the right edge into the ring.
  const band = h('div', { position: 'absolute', right: 0, top: 0, width: barW, height: P ? circTop + 220 : circTop + Math.round(D * 0.3), background: BRAND });

  const web = P ? 'www.devlensbd.org' : 'devlensbd.org';
  const foot = h('div', { position: 'absolute', left: pad, bottom: footBottom, flexDirection: P ? 'column' : 'row', alignItems: P ? 'flex-start' : 'center', gap: P ? 0 : 18 },
    img(getLogo(), { width: logoW, height: logoH }),
    h('div', { flexDirection: 'column', marginTop: P ? 12 : 0 },
      date ? h('div', { fontSize: P ? 25 : 16, fontWeight: 600, color: GREY, lineHeight: 1.2 }, date) : null,
      h('div', { fontSize: P ? 25 : 16, fontWeight: 800, color: BRAND, lineHeight: 1.2 }, web)));
  // Square card: the credit sits on the photo, bottom right, in small white type with a soft shadow.
  const creditEl = !credit ? null : creditInside
    ? h('div', { position: 'absolute', right: 36, bottom: 22, fontSize: 17, fontWeight: 600, color: '#ffffff', textShadow: '0 1px 4px rgba(0,0,0,0.85)' }, credit)
    : h('div', { position: 'absolute', right: P ? 36 : 24, bottom: P ? 22 : 10, fontSize: P ? 17 : 12, fontWeight: 500, color: CREDIT }, credit);

  const bodyBox = bodyEl ? h('div', { position: 'absolute', left: pad, top: bodyTop, width: bodyW, maxHeight: Ht - bodyTop - footH - footBottom - 30, overflow: 'hidden' }, bodyEl) : null;
  return h('div', { position: 'relative', width: Wd, height: Ht, background: '#ffffff', fontFamily: 'Manrope', overflow: 'hidden' },
    band, circle, headEl, bodyBox, foot, creditEl);
}

export async function renderCard(post, layout = 'landscape') {
  const [w, hh] = layout === 'portrait' ? [SQ, SQ] : [W, H];
  const svg = await satori(await tree(cardFor(post), layout), { width: w, height: hh, fonts: getFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: w } }).render().asPng();
}

// Dark theme (owner request, 13 Dec 2026).
// The site's CSS sets most colours as fixed values, so instead of keeping a second hand-written stylesheet in step,
// this build step reads every built stylesheet and, right after each rule that sets a colour, adds a dark-theme copy:
//   light backgrounds -> dark surfaces, dark text and borders -> light, brand and accent colours (green, orange) kept.
// The copies use :where(:root[data-theme="dark"]) so they add no specificity and keep the original cascade order.
// Hand-written fixes for places the automatic rules cannot judge live in src/styles/dark.css.
// The theme is switched by the button in the header (Base.astro), which sets data-theme on <html>.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';

const DARK = ':where(:root[data-theme="dark"])';
// Selectors left alone: areas that are already dark or sit on photos, and white buttons on photos.
const SKIP = /\.lead\b|\.lead-|\.ln-|\.btn-light|\.site-footer|\.footer-|\.spot-strip|\.evx-hero|\.fund-band\s*\.btn-light/;

const hex = (h) => {
  h = h.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const toHex = (rgb) => '#' + rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const lum = ([r, g, b]) => {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const toHsl = ([r, g, b]) => {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
};
const fromHsl = ([h, s, l]) => {
  const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255];
};

// Neutral greys get a slight blue-slate cast so dark surfaces do not look muddy.
// Judge "neutral" by chroma, not HSL saturation: near-white creams like #f4f4ef have high saturation but almost no colour.
const chroma = (rgb) => (Math.max(...rgb) - Math.min(...rgb)) / 255;
const tint = (rgb, h, s) => (chroma(rgb) < 0.07 ? [212, 0.16, true] : [h, Math.min(s, 0.45), false]);
const surface = (rgb) => { const [h, s, l] = toHsl(rgb); const [th, ts, neutral] = tint(rgb, h, s); return fromHsl([th, neutral ? ts : ts * 0.55, 0.105 + (1 - l) * 1.0]); };
const line = (rgb) => { const [h, s, l] = toHsl(rgb); const [th, ts] = tint(rgb, h, s); return fromHsl([th, ts * 0.7, Math.min(0.34, 0.2 + (1 - l) * 0.6)]); };
const text = (rgb) => { const [h, s, l] = toHsl(rgb); return fromHsl([h, s < 0.1 ? 0.08 : Math.min(s, 0.7), 0.93 - l * 0.55]); };

// kind: 'bg' | 'fg' | 'border'. Returns a new colour, or null to keep it.
function mapColor(rgb, kind) {
  const L = lum(rgb);
  if (kind === 'bg') return L > 0.55 ? surface(rgb) : null;
  if (kind === 'fg') return L < 0.2 ? text(rgb) : null;
  if (L > 0.55) return line(rgb);
  if (L < 0.05) return text(rgb);
  return null;
}

const COLOR_RE = /#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{4}\b|#[0-9a-fA-F]{3}\b|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+\s*)?\)|\bwhite\b|\bblack\b/g;
function mapValue(value, kind, vars) {
  let v = value.replace(/var\((--[\w-]+)(?:\s*,\s*([^)]+))?\)/g, (m, name, fb) => vars[name] || (fb ? fb.trim() : m));
  let changed = false;
  v = v.replace(COLOR_RE, (c) => {
    let rgb, alpha = 1;
    if (c === 'white') rgb = [255, 255, 255];
    else if (c === 'black') rgb = [0, 0, 0];
    else if (c[0] === '#') {
      // The minifier writes translucent colours as #rgba or #rrggbbaa.
      let h = c.slice(1);
      if (h.length === 4 || h.length === 8) { const a = h.length === 4 ? h[3] + h[3] : h.slice(6); alpha = parseInt(a, 16) / 255; h = h.length === 4 ? h.slice(0, 3) : h.slice(0, 6); }
      rgb = hex(h);
    }
    else { const n = c.match(/[\d.]+/g).map(Number); rgb = n.slice(0, 3); alpha = n[3] ?? 1; }
    // Faint translucent colours are overlays on photos or shadows: leave them. A mostly opaque light
    // background (a white panel at 60-90%) becomes a dark panel at the same opacity.
    // Faint dark hairlines (ink at 5-40%) would vanish on a dark page: use faint white lines instead.
    if (kind === 'border' && alpha < 0.95 && lum(rgb) < 0.05) { changed = true; return `rgba(255,255,255,${Math.min(0.3, +(alpha * 1.3).toFixed(3))})`; }
    if (alpha < 0.5 || (alpha < 0.95 && kind !== 'bg')) return c;
    const out = mapColor(rgb, kind);
    if (!out) return c;
    changed = true;
    if (alpha < 0.95) return `rgba(${out.map(Math.round).join(',')},${alpha})`;
    return toHex(out);
  });
  return changed ? v : null;
}

const kindOf = (prop) => {
  if (/^background(-color|-image)?$/.test(prop)) return 'bg';
  if (prop === 'color' || prop === 'fill' || prop === 'stroke' || prop === 'caret-color' || prop === 'text-decoration-color') return 'fg';
  if (/^(border|outline)(-(top|right|bottom|left|block|inline)(-start|-end)?)?(-color)?$/.test(prop) || prop === 'border-color' || prop === 'column-rule-color') return 'border';
  return null;
};

function collectVars(root, vars) {
  root.walkRules((r) => {
    if (!/^(:root|html)$/.test(r.selector.trim())) return;
    r.walkDecls(/^--/, (d) => { vars[d.prop] = d.value; });
  });
}

export function darkenCss(css, vars = {}) {
  const root = postcss.parse(css);
  collectVars(root, vars);
  const adds = [];
  root.walkRules((rule) => {
    if (rule.parent && rule.parent.type === 'atrule' && /keyframes$/i.test(rule.parent.name)) return;
    if (rule.selector.includes('data-theme')) return;
    const sels = rule.selectors.filter((s) => !/^(:root|html)\b/.test(s.trim()) && !SKIP.test(s));
    if (!sels.length) return;
    // Text on a kept brand or accent background (a green pill) keeps its own colour.
    let keptBg = false;
    rule.walkDecls((d) => { const k = kindOf(d.prop); if (k === 'bg' && /#|rgb|var\(/.test(d.value) && !/gradient/.test(d.value) && mapValue(d.value, 'bg', vars) === null) keptBg = !/transparent|none/.test(d.value); });
    const decls = [];
    rule.walkDecls((d) => {
      if (d.prop.startsWith('--')) return;
      const k = kindOf(d.prop) || (d.prop === 'border' || d.prop.startsWith('border-') ? 'border' : d.prop === 'box-shadow' ? null : null);
      if (!k) return;
      if (k === 'fg' && keptBg) return;
      const nv = mapValue(d.value, k, vars);
      if (nv) decls.push({ prop: d.prop, value: nv, important: d.important });
    });
    if (!decls.length) return;
    const clone = postcss.rule({ selectors: sels.map((s) => `${DARK} ${s}`) });
    decls.forEach((d) => clone.append(postcss.decl(d)));
    adds.push([rule, clone]);
  });
  for (const [rule, clone] of adds) rule.after(clone);
  return root.toString();
}

// Inline style="" colours inside story content and pages (from the old WordPress posts and data files).
export function inlineCss(htmlFiles) {
  const seen = new Map();
  const re = /style="([^"]*)"/g;
  for (const f of htmlFiles) {
    const html = fs.readFileSync(f, 'utf8');
    let m;
    while ((m = re.exec(html))) {
      for (const part of m[1].split(';')) {
        const i = part.indexOf(':'); if (i < 0) continue;
        const prop = part.slice(0, i).trim().toLowerCase(), val = part.slice(i + 1).trim();
        if (!/^(color|background|background-color)$/.test(prop) || !/^#[0-9a-f]{3,6}$/i.test(val)) continue;
        seen.set(prop + ':' + val, [prop, val]);
      }
    }
  }
  const out = [];
  for (const [prop, val] of seen.values()) {
    const k = prop === 'color' ? 'fg' : 'bg';
    const nv = mapValue(val, k, {});
    if (!nv) continue;
    // style*="color:#x" also matches "background-color:#x", so text rules skip elements that set a background.
    const sel = k === 'fg'
      ? `[style*="color:${val}" i]:not([style*="background-color:${val}" i]):not([style*="background:"]):not([style*="background-color:"])`
      : `[style*="${prop}:${val}" i]`;
    out.push(`${DARK} ${sel}{${prop}:${nv} !important}`);
  }
  return out.join('\n');
}

const walk = (dir, ext, acc = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'pagefind' && e.name !== 'media') walk(p, ext, acc); }
    else if (p.endsWith(ext)) acc.push(p);
  }
  return acc;
};

export default function darkTheme() {
  return {
    name: 'devlens-dark-theme',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const vars = {};
        // Read the :root tokens first so var(--x) can be judged in every file.
        const cssFiles = walk(out, '.css');
        for (const f of cssFiles) collectVars(postcss.parse(fs.readFileSync(f, 'utf8')), vars);
        let rules = 0;
        for (const f of cssFiles) {
          const src = fs.readFileSync(f, 'utf8');
          if (src.includes(DARK)) continue;
          const dark = darkenCss(src, { ...vars });
          rules += (dark.match(/:where\(:root\[data-theme="dark"\]\)/g) || []).length;
          fs.writeFileSync(f, dark);
        }
        // Inline <style> blocks in pages (Astro inlines very small stylesheets).
        const htmlFiles = walk(out, '.html');
        for (const f of htmlFiles) {
          const html = fs.readFileSync(f, 'utf8');
          if (!html.includes('<style')) continue;
          const next = html.replace(/<style([^>]*)>([\s\S]*?)<\/style>/g, (m, a, css) => (css.includes(DARK) ? m : `<style${a}>${darkenCss(css, { ...vars })}</style>`));
          if (next !== html) fs.writeFileSync(f, next);
        }
        const inline = inlineCss(htmlFiles);
        fs.writeFileSync(path.join(out, 'dark-inline.css'), inline + '\n');
        logger.info(`Dark theme: ${rules} rules added in ${cssFiles.length} stylesheets, ${inline.split('\n').filter(Boolean).length} inline-colour rules.`);
      },
    },
  };
}

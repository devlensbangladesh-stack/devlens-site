// Drawing helper for NewYear.astro, kept outside it because the Astro parser misreads the divisions.
// One firework: two rings of rays with a spark at each tip, drawn around 0,0 with radius 50.
const ray = (a, r1, r2) => { const c = Math.cos(a), s = Math.sin(a); return `M${(c * r1).toFixed(1)} ${(s * r1).toFixed(1)}L${(c * r2).toFixed(1)} ${(s * r2).toFixed(1)}`; };
const ring = (n, r1, r2, off = 0) => Array.from({ length: n }, (_, i) => ray((i / n) * 2 * Math.PI + off, r1, r2)).join('');
const tips = (n, d, off = 0) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI + off; return [(Math.cos(a) * d).toFixed(1), (Math.sin(a) * d).toFixed(1)]; });
export const burst = (a, b) => `<path d="${ring(16, 16, 40)}" stroke="${a}" stroke-width="2" stroke-linecap="round"/><path d="${ring(16, 9, 24, Math.PI / 16)}" stroke="${b}" stroke-width="1.6" stroke-linecap="round"/>` + tips(16, 47).map(([p, q]) => `<circle cx="${p}" cy="${q}" r="1.7" fill="${a}"/>`).join('') + tips(16, 31, Math.PI / 16).map(([p, q]) => `<circle cx="${p}" cy="${q}" r="1.3" fill="${b}"/>`).join('');

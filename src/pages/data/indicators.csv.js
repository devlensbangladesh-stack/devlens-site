// The Data page's indicator table as a spreadsheet file: /data/indicators.csv
import { pages } from '../../lib/data.js';
const decode = (s) => s.replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)).replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
const cell = (s) => `"${s.replace(/"/g, '""')}"`;
export function GET() {
  const body = pages.find((p) => p.slug === 'data').content.match(/<tbody>([\s\S]*?)<\/tbody>/)[1];
  const rows = [...body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(([, r]) => {
    const cells = [...r.matchAll(/<td>([\s\S]*?)<\/td>/g)].map((m) => m[1]);
    const href = decode((cells[3].match(/href="([^"]+)"/) || [])[1] || '');
    return [...cells.map(decode), href.startsWith('/') ? `https://devlensbd.org${href}` : href].map(cell).join(',');
  });
  const text = '\ufeff' + ['Indicator,Value,Period,Source,Source link', ...rows].join('\r\n') + '\r\n';
  return new Response(text, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}

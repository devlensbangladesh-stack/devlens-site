// Social feeds read by Make.com, which publishes each new item to the Devlens page on that platform.
// Items come from src/data/social.json, written by the daily social run. An item appears only
// once its `date` (Dhaka) has arrived; the guid (`id`) must never change once published.
import social from '../../data/social.json';
import { dhakaToday } from '../../lib/data.js';

const PLATFORMS = ['linkedin', 'facebook'];
// Posting slots (owner's instruction, 14 Dec 2026: spread the day's posts, never all at once). Make.com takes one
// item per run, oldest pubDate first, and runs through the day, so each post gets its own Dhaka time. The order is
// lead, important news, rhythm post, then the Friday funding or Saturday research post. A post can set `time`
// ("HH:MM", Dhaka) to choose its own slot. Distinct times also keep Make from treating two items as one.
const SLOTS = { facebook: ['09:00', '13:00', '17:00', '21:00'], linkedin: ['09:00', '12:00', '15:00', '18:00'] };
const ORDER = (id) => (/-lead-/.test(id) ? 0 : /-news-/.test(id) ? 1 : /-(funding|research)-/.test(id) ? 3 : 2);
// Posts up to 14 Dec 2026 keep the old single 10:00 stamp, so Make never sees an already-posted item as newer.
const slotTime = (p, platform) => (p.date <= '2026-12-14' ? '10:00' : p.time || SLOTS[platform][ORDER(p.id)]);
const pubDate = (p, platform) => new Date(`${p.date}T${slotTime(p, platform)}:00+06:00`);
const esc = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function getStaticPaths() {
  return PLATFORMS.map((platform) => ({ params: { platform } }));
}

export function GET({ params, site }) {
  const today = dhakaToday();
  const items = (social.posts || [])
    .filter((p) => p.platform === params.platform && p.id && p.text && p.url && p.date <= today)
    .sort((a, b) => pubDate(b, params.platform) - pubDate(a, params.platform))
    .slice(0, 20)
    .map((p) => {
      // Each post links to its share page (/s/<id>/), whose link preview is the post's Devlens card;
      // the card image is also given as the enclosure for modules that post a photo.
      const share = new URL(`/s/${p.id}/`, site).href;
      const card = new URL(`/social/cards/${p.id}.png`, site).href;
      // Facebook (owner's instruction, 15 Dec 2026): no link in the caption; Make.com posts the <link> as the
      // first comment. LinkedIn keeps the link in the post text.
      const text = params.platform === 'facebook'
        ? p.text.split('\n').filter((l) => !l.includes(p.url) && !/^https?:\/\/\S+$/.test(l.trim())).join('\n')
        : p.text.split(p.url).join(share);
      return `<item><title>${esc(p.text.split('\n')[0].slice(0, 120))}</title><link>${esc(share)}</link><guid isPermaLink="false">${esc(p.id)}</guid><pubDate>${pubDate(p, params.platform).toUTCString()}</pubDate><description>${esc(text)}</description><enclosure url="${esc(card)}" type="image/png" length="0" /><media:content url="${esc(card)}" medium="image" type="image/png" width="1200" height="628" /></item>`;
    })
    .join('');
  const self = new URL(`/social/${params.platform}.xml`, site);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>Devlens Bangladesh: ${params.platform} posts</title><link>${site}</link><atom:link href="${self}" rel="self" type="application/rss+xml" /><description>Posts queued for the Devlens ${params.platform} page</description><language>en</language>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

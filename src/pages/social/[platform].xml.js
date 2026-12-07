// Social feeds read by Make.com, which publishes each new item to the Devlens page on that platform.
// Items come from src/data/social.json, written by the daily social run. An item appears only
// once its `date` (Dhaka) has arrived; the guid (`id`) must never change once published.
import social from '../../data/social.json';
import { dhakaToday } from '../../lib/data.js';

const PLATFORMS = ['linkedin', 'facebook'];
const esc = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function getStaticPaths() {
  return PLATFORMS.map((platform) => ({ params: { platform } }));
}

export function GET({ params, site }) {
  const today = dhakaToday();
  const items = (social.posts || [])
    .filter((p) => p.platform === params.platform && p.id && p.text && p.url && p.date <= today)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 20)
    .map((p) => {
      // Each post links to its share page (/s/<id>/), whose link preview is the post's Devlens card;
      // the card image is also given as the enclosure for modules that post a photo.
      const share = new URL(`/s/${p.id}/`, site).href;
      const card = new URL(`/social/cards/${p.id}.png`, site).href;
      const text = p.text.split(p.url).join(share);
      return `<item><title>${esc(p.text.split('\n')[0].slice(0, 120))}</title><link>${esc(share)}</link><guid isPermaLink="false">${esc(p.id)}</guid><pubDate>${new Date(p.date + 'T10:00:00+06:00').toUTCString()}</pubDate><description>${esc(text)}</description><enclosure url="${esc(card)}" type="image/png" length="0" /><media:content url="${esc(card)}" medium="image" type="image/png" width="1200" height="628" /></item>`;
    })
    .join('');
  const self = new URL(`/social/${params.platform}.xml`, site);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>Devlens Bangladesh: ${params.platform} posts</title><link>${site}</link><atom:link href="${self}" rel="self" type="application/rss+xml" /><description>Posts queued for the Devlens ${params.platform} page</description><language>en</language>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

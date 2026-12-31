// Portrait (1080x1350) card for each post in src/data/social.json, for photo posts (see src/lib/social-card.js).
import fs from 'node:fs';
import path from 'node:path';
import social from '../../../../data/social.json';
import { renderCard } from '../../../../lib/social-card.js';

export function getStaticPaths() {
  return (social.posts || []).filter((p) => p.id && p.url && p.text).map((post) => ({ params: { id: post.id }, props: { post } }));
}

export async function GET({ props }) {
  // `card.file` (a /media/ PNG) posts a hand-made card as it is (owner request, 31 Dec 2026).
  const made = props.post.card?.file && path.join(process.cwd(), 'public', props.post.card.file);
  if (made && fs.existsSync(made)) return new Response(fs.readFileSync(made), { headers: { 'Content-Type': 'image/png' } });
  return new Response(await renderCard(props.post, 'portrait'), { headers: { 'Content-Type': 'image/png' } });
}

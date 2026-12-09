// Portrait (1080x1350) card for each post in src/data/social.json, for photo posts (see src/lib/social-card.js).
import social from '../../../../data/social.json';
import { renderCard } from '../../../../lib/social-card.js';

export function getStaticPaths() {
  return (social.posts || []).filter((p) => p.id && p.url && p.text).map((post) => ({ params: { id: post.id }, props: { post } }));
}

export async function GET({ props }) {
  return new Response(await renderCard(props.post, 'portrait'), { headers: { 'Content-Type': 'image/png' } });
}

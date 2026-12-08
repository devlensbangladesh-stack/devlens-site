// Responsive WebP sources for local photos (Web Vitals fix, Dec 2026).
// The build step in integrations/webp-variants.mjs writes name-640.webp and name-1280.webp
// next to every .jpg/.png under /media/. In `astro dev` those files do not exist, so this
// returns nothing there and the plain JPEG is used.
export const VARIANT_WIDTHS = [640, 1280];

export function srcsetFor(src, sizes = '100vw') {
  if (!import.meta.env.PROD || !src || !/^\/media\/.+\.(jpe?g|png)$/i.test(src)) return {};
  const base = src.replace(/\.(jpe?g|png)$/i, '');
  return { srcset: VARIANT_WIDTHS.map((w) => `${base}-${w}.webp ${w}w`).join(', '), sizes };
}

export const SIZES = {
  full: '100vw',
  article: '(max-width: 820px) calc(100vw - 48px), 772px',
  card: '(max-width: 700px) calc(100vw - 48px), 420px',
};

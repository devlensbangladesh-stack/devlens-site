// After `astro build`, write smaller WebP copies of every photo under dist/media:
// photo.jpg -> photo-640.webp and photo-1280.webp. Templates point to them with srcset
// (see src/lib/img.js), so phones download a fraction of the original JPEG.
// Originals are never changed. Images narrower than a width are not enlarged.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const WIDTHS = [640, 1280];

async function* walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(jpe?g|png)$/i.test(e.name)) yield p;
  }
}

export default function webpVariants() {
  return {
    name: 'devlens-webp-variants',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const media = path.join(fileURLToPath(dir), 'media');
        try { await fs.access(media); } catch { return; }
        const files = [];
        for await (const f of walk(media)) files.push(f);
        const started = Date.now();
        let made = 0, failed = 0;
        const queue = files.slice();
        const worker = async () => {
          for (let f; (f = queue.shift()); ) {
            const base = f.replace(/\.(jpe?g|png)$/i, '');
            for (const w of WIDTHS) {
              try {
                await sharp(f).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 72, effort: 4 }).toFile(`${base}-${w}.webp`);
                made++;
              } catch (e) {
                // A broken file falls back to the original JPEG/PNG; copy it so srcset never 404s.
                failed++;
                await fs.copyFile(f, `${base}-${w}.webp`).catch(() => {});
              }
            }
          }
        };
        await Promise.all(Array.from({ length: 4 }, worker));
        logger.info(`WebP variants: ${made} written, ${failed} failed, ${files.length} photos, ${((Date.now() - started) / 1000).toFixed(1)}s`);
      },
    },
  };
}

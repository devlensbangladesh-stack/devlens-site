import { defineConfig } from 'astro/config';
import webpVariants from './integrations/webp-variants.mjs';

export default defineConfig({
  site: 'https://devlensbd.org',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [webpVariants()],
});

// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio actual del club. Se conserva en la migración (TECHNICAL_ARCHITECTURE §10).
export default defineConfig({
  site: 'https://innaedo.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: {
    // HTML-first: CSS crítico en línea cuando es pequeño.
    inlineStylesheets: 'auto',
  },
});

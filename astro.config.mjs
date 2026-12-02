// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio actual del club. Se conserva en la migración (TECHNICAL_ARCHITECTURE §10).
export default defineConfig({
  site: 'https://innaedo.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Páginas con noindex mientras les faltan datos del club (BUILD_PLAN paso 6).
      filter: (page) => !page.includes('/horarios-y-precios/'),
    }),
  ],
  build: {
    // HTML-first: CSS crítico en línea cuando es pequeño.
    inlineStylesheets: 'auto',
  },
});

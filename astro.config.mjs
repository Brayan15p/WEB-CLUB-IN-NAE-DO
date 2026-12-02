// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// ¿Hay piezas publicadas en DO JANG? Si no, su portada lleva noindex y sale del sitemap.
const dir = './src/content/do-jang';
const hayPublicadas = readdirSync(dir).some(
  (f) => f.endsWith('.md') && /^borrador:\s*false\s*$/m.test(readFileSync(`${dir}/${f}`, 'utf8')),
);

// Dominio actual del club. Se conserva en la migración (TECHNICAL_ARCHITECTURE §10).
export default defineConfig({
  site: 'https://innaedo.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Páginas con noindex mientras les faltan datos del club (BUILD_PLAN paso 6).
      filter: (page) =>
        !page.includes('/horarios-y-precios/') && (hayPublicadas || !page.endsWith('/do-jang/')),
    }),
  ],
  build: {
    // HTML-first: CSS crítico en línea cuando es pequeño.
    inlineStylesheets: 'auto',
  },
});

import { readFileSync } from 'node:fs';

/** Todas las páginas indexables, leídas del sitemap generado (fuente única: el build). */
export function paginas(): string[] {
  const xml = readFileSync('dist/sitemap-0.xml', 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
}

/** Páginas que pueden existir fuera del sitemap (noindex temporal mientras les faltan datos). */
export const paginasNoIndexadas = [
  '/horarios-y-precios/',
  '/do-jang/',
  '/clase-de-prueba/recibido/',
  '/clase-de-prueba/no-enviado/',
  ...paginasPrototipo(),
];

/**
 * Prototipos para revisión del club (src/lib/prototipos.ts): solo existen si el build se hizo con PROTOTIPOS=1,
 * como en el CI. Las pruebas se corren con la misma variable: `PROTOTIPOS=1 npm run build && PROTOTIPOS=1 npm test`.
 * Si el CI la pide y el build no generó la página, la prueba falla con 404 (no se salta en silencio).
 */
export function paginasPrototipo(): string[] {
  return process.env['PROTOTIPOS'] === '1' ? ['/historia/', '/prueba-de-uso/'] : [];
}

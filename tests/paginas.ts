import { readFileSync } from 'node:fs';

/** Todas las páginas indexables, leídas del sitemap generado (fuente única: el build). */
export function paginas(): string[] {
  const xml = readFileSync('dist/sitemap-0.xml', 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
}

/** Páginas que pueden existir fuera del sitemap (noindex temporal mientras les faltan datos). */
export const paginasNoIndexadas = ['/horarios-y-precios/', '/do-jang/', '/clase-de-prueba/recibido/', '/clase-de-prueba/no-enviado/'];

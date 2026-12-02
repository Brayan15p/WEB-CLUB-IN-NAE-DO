import { readFileSync } from 'node:fs';

/** Todas las páginas indexables, leídas del sitemap generado (fuente única: el build). */
export function paginas(): string[] {
  const xml = readFileSync('dist/sitemap-0.xml', 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
}

/** Páginas que existen pero están fuera del sitemap (noindex temporal). */
export const paginasNoIndexadas = ['/horarios-y-precios/'];

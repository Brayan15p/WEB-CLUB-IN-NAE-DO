import { getCollection, type CollectionEntry } from 'astro:content';

/** Los borradores se ven en desarrollo y en previews de Vercel; nunca en producción. */
export const mostrarBorradores =
  import.meta.env.DEV ||
  import.meta.env.PUBLIC_REVIEW === '1' ||
  (typeof process !== 'undefined' && process.env['VERCEL_ENV'] === 'preview');

export async function piezas(): Promise<CollectionEntry<'doJang'>[]> {
  const todas = await getCollection('doJang', (p) => mostrarBorradores || !p.data.borrador);
  return todas.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

export async function piezasPublicadas(): Promise<CollectionEntry<'doJang'>[]> {
  return (await getCollection('doJang', (p) => !p.data.borrador)).sort(
    (a, b) => b.data.fecha.getTime() - a.data.fecha.getTime(),
  );
}

/** Minutos de lectura aproximados (220 palabras/min). */
export function minutosLectura(texto: string): number {
  return Math.max(1, Math.round(texto.trim().split(/\s+/).length / 220));
}

export const formatoFecha = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

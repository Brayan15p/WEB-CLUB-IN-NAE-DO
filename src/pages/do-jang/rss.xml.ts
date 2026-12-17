import type { APIRoute } from 'astro';
import { club } from '../../data/club';
import { piezasPublicadas } from '../../lib/dojang';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** RSS 2.0 sin dependencias. Solo piezas publicadas (nunca borradores). */
export const GET: APIRoute = async () => {
  const items = (await piezasPublicadas())
    .map((p) => {
      const url = new URL(`/do-jang/${p.id}/`, club.url).href;
      return `<item><title>${esc(p.data.titulo)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.data.fecha.toUTCString()}</pubDate><category>${esc(p.data.categoria)}</category><description>${esc(p.data.bajada)}</description></item>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>DO JANG · ${esc(club.nombre)}</title><link>${club.url}/do-jang/</link><description>La revista del Club IN NAE DO: filosofía, técnica, ciencia honesta y comunidad.</description><language>es-CO</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};

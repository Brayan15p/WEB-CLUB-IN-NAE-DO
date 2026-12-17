/**
 * Origen público desde donde se sirve este build: el que deben usar las tarjetas al compartir (og:image, og:url).
 *
 * Antes del lanzamiento, el sitio vive en Vercel (in-nae-do.vercel.app) e innaedo.com sigue siendo el WordPress
 * viejo. Si la tarjeta de WhatsApp o Facebook apunta a innaedo.com, la imagen no existe allí y el enlace se comparte
 * sin foto (Facebook además sigue og:url y muestra la página vieja). Por eso la tarjeta usa el dominio de producción
 * que reporta Vercel en el build. Cuando innaedo.com se conecte al proyecto, Vercel reportará innaedo.com y todo
 * coincide con `site` sin tocar código.
 *
 * El canonical y el JSON-LD siguen en `site` (innaedo.com): son la identidad del club. Mientras tanto, en
 * *.vercel.app nada se indexa (X-Robots-Tag en vercel.json).
 */
export function origenPublico(site: URL | string, env: Record<string, string | undefined> = process.env): URL {
  const dominio = env['VERCEL_PROJECT_PRODUCTION_URL'];
  if (env['VERCEL_ENV'] === 'production' && dominio && /^[a-z0-9.-]+$/i.test(dominio)) return new URL(`https://${dominio}`);
  return new URL(site);
}

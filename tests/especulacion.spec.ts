import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

/**
 * Navegación instantánea (BENCHMARK_STARTUPS §3.2): Speculation Rules por cabecera HTTP.
 * Sin JavaScript propio: Chrome descarga la página siguiente cuando el dedo o el ratón se acercan al enlace,
 * y la deja lista al tocarlo. Los navegadores sin soporte navegan normal.
 * La cabecera la pone Vercel (vercel.json); `astro preview` no la envía, así que aquí se agrega a mano.
 */

const reglas = JSON.parse(readFileSync('public/reglas-especulacion.json', 'utf8')) as Record<
  'prefetch' | 'prerender',
  { where: { and: unknown[] }; eagerness: string }[]
>;

test.beforeEach(({}, info) => test.skip(info.project.name !== 'escritorio', 'Basta con un proyecto: son reglas del navegador.'));

test('especulación: Vercel envía la cabecera en todas las páginas y sirve las reglas con su tipo', () => {
  const config = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
    headers: { source: string; headers: { key: string; value: string }[] }[];
  };
  const global = config.headers.find((h) => h.source === '/(.*)');
  expect(global?.headers).toContainEqual({ key: 'Speculation-Rules', value: '"/reglas-especulacion.json"' });
  const archivo = config.headers.find((h) => h.source === '/reglas-especulacion.json');
  expect(archivo?.headers).toContainEqual({ key: 'Content-Type', value: 'application/speculationrules+json' });
});

test('especulación: nunca toca el formulario, sus resultados ni la medición', () => {
  const prohibidas = ['/clase-de-prueba/recibido/', '/clase-de-prueba/no-enviado/', '/api/*', '/_vercel/*'];
  for (const tipo of ['prefetch', 'prerender'] as const) {
    for (const regla of reglas[tipo]) {
      const texto = JSON.stringify(regla.where);
      for (const ruta of prohibidas) expect(texto, `${tipo} excluye ${ruta}`).toContain(`{"not":{"href_matches":"${ruta}"}}`);
    }
  }
  // Prerender (ejecuta la página) solo al tocar; prefetch (solo descarga el HTML) al acercarse.
  expect(reglas.prerender.map((r) => r.eagerness)).toEqual(['conservative']);
  expect(reglas.prefetch.map((r) => r.eagerness)).toEqual(['moderate']);
});

test('especulación: Chrome acepta las reglas y precarga la página al pasar sobre un enlace', async ({ page }) => {
  // Simula lo que hace Vercel: la cabecera en cada documento y el tipo correcto en el archivo de reglas.
  await page.route('**/*', async (route) => {
    const req = route.request();
    if (req.url().endsWith('/reglas-especulacion.json')) {
      const res = await route.fetch();
      return route.fulfill({ response: res, headers: { ...res.headers(), 'content-type': 'application/speculationrules+json' } });
    }
    if (req.resourceType() !== 'document') return route.continue();
    const res = await route.fetch();
    return route.fulfill({ response: res, headers: { ...res.headers(), 'speculation-rules': '"/reglas-especulacion.json"' } });
  });

  const cdp = await page.context().newCDPSession(page);
  const conjuntos: { errorType?: string; errorMessage?: string; sourceText: string }[] = [];
  const precargas: { url: string; estado: string }[] = [];
  cdp.on('Preload.ruleSetUpdated', (e) => conjuntos.push(e.ruleSet));
  cdp.on('Preload.prefetchStatusUpdated', (e) => precargas.push({ url: e.prefetchUrl, estado: e.status }));
  await cdp.send('Preload.enable');

  await page.goto('/');
  await expect.poll(() => conjuntos.length, { message: 'Chrome cargó las reglas' }).toBeGreaterThan(0);
  for (const c of conjuntos) expect(c.errorType, c.errorMessage).toBeUndefined();

  const enlace = page.locator('main a[href="/taekwondo/#ninos"]').first();
  await enlace.scrollIntoViewIfNeeded();
  await enlace.hover();
  await expect
    .poll(() => precargas.some((p) => new URL(p.url).pathname === '/taekwondo/'), { message: 'precargó /taekwondo/', timeout: 5000 })
    .toBe(true);
});

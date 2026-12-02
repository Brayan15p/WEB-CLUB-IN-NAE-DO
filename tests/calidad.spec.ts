import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { paginas, paginasNoIndexadas } from './paginas';

const todas = [...new Set([...paginas(), ...paginasNoIndexadas])];

for (const ruta of todas) {
  test.describe(`Página ${ruta}`, () => {
    test('accesibilidad WCAG 2.2 AA (axe): sin violaciones serias ni críticas', async ({ page }) => {
      await page.goto(ruta);
      const resultado = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const graves = resultado.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(
        graves.map((v) => `${v.id}: ${v.help} → ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`),
      ).toEqual([]);
    });

    test('SEO básico: un h1, título, descripción, canonical, idioma y JSON-LD válido', async ({ page }) => {
      await page.goto(ruta);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('html')).toHaveAttribute('lang', 'es-CO');
      expect((await page.title()).length).toBeGreaterThan(10);
      const descripcion = await page.locator('meta[name="description"]').getAttribute('content');
      expect(descripcion?.length ?? 0).toBeGreaterThan(50);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${ruta}$`));
      for (const bloque of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        expect(() => JSON.parse(bloque)).not.toThrow();
      }
    });

    test('vista previa al compartir: imagen 1200×630 que existe y tiene texto alternativo', async ({ page, request }) => {
      await page.goto(ruta);
      const meta = (p: string) => page.locator(`meta[property="${p}"]`).getAttribute('content');
      const imagen = await meta('og:image');
      expect(imagen).toMatch(/^https:\/\/innaedo\.com\//);
      expect(await meta('og:image:width')).toBe('1200');
      expect(await meta('og:image:height')).toBe('630');
      expect((await meta('og:image:alt'))?.length ?? 0).toBeGreaterThan(10);
      const r = await request.get(new URL(imagen!).pathname);
      expect(r.status()).toBe(200);
      expect(r.headers()['content-type']).toContain('image/jpeg');
    });

    test('imágenes con texto alternativo y dimensiones (sin saltos de diseño)', async ({ page }) => {
      await page.goto(ruta);
      const imagenes = page.locator('img');
      for (const img of await imagenes.all()) {
        expect(await img.getAttribute('alt')).not.toBeNull();
        expect(await img.getAttribute('width')).not.toBeNull();
        expect(await img.getAttribute('height')).not.toBeNull();
      }
    });
  });
}

test('coherencia índice/sitemap: ninguna página noindex está en el sitemap', async ({ page }) => {
  const enSitemap = new Set(paginas());
  for (const ruta of todas) {
    await page.goto(ruta);
    const robots = await page.evaluate(
      () => document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '',
    );
    if (robots.includes('noindex')) expect(enSitemap.has(ruta), ruta).toBe(false);
  }
});

test('enlaces internos: ninguno roto', async ({ page, request }) => {
  const vistos = new Set<string>();
  for (const ruta of todas) {
    await page.goto(ruta);
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
    for (const href of hrefs) vistos.add(href.split('#')[0]!);
  }
  for (const href of vistos) {
    const r = await request.get(href);
    expect(r.status(), href).toBe(200);
  }
});

test('llms.txt: solo enlaza páginas indexables que existen', async ({ request }) => {
  const r = await request.get('/llms.txt');
  expect(r.status()).toBe(200);
  const texto = await r.text();
  expect(texto.startsWith('# IN NAE DO')).toBe(true);
  const indexables = new Set(paginas());
  const internos = [...texto.matchAll(/\]\((https:\/\/innaedo\.com[^)]*)\)/g)].map((m) => new URL(m[1]!).pathname);
  expect(internos.length).toBeGreaterThan(5);
  for (const ruta of internos) expect(indexables.has(ruta), ruta).toBe(true);
});

test('páginas públicas sin callejones: ningún "Por confirmar" a la vista', async ({ page }) => {
  for (const ruta of paginas()) {
    await page.goto(ruta);
    await expect(page.getByText('Por confirmar', { exact: false }), ruta).toHaveCount(0);
  }
});

test('celular angosto (360 px): ninguna página se desborda hacia los lados', async ({ browser }) => {
  const contexto = await browser.newContext({ viewport: { width: 360, height: 780 } });
  const page = await contexto.newPage();
  for (const ruta of todas) {
    await page.goto(ruta);
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(ancho, ruta).toBeLessThanOrEqual(360);
  }
  await contexto.close();
});

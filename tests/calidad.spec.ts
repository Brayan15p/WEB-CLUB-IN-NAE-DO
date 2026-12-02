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

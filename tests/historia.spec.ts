import { test, expect } from '@playwright/test';
import { paginas, paginasPrototipo } from './paginas';

/**
 * Prototipo /historia/ (dirección C "Gil"): la línea del camino, el mapa sin JS, las notas y el coreano.
 * Solo corre si el build incluyó los prototipos (PROTOTIPOS=1, como en el CI). Además de estas pruebas,
 * calidad.spec.ts le pasa axe, SEO, CSP, enlaces y el ancho de 360 px, como a cualquier página.
 */
test.skip(paginasPrototipo().length === 0, 'Build sin prototipos (PROTOTIPOS=1 los incluye)');

const RUTA = '/historia/';

test('historia: noindex, fuera del sitemap y fuera del menú', async ({ page }) => {
  await page.goto(RUTA);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  expect(paginas()).not.toContain(RUTA);
  await expect(page.locator(`header a[href="${RUTA}"], footer a[href="${RUTA}"]`)).toHaveCount(0);
  await expect(page.getByRole('note').filter({ hasText: 'Prototipo para revisión del club' })).toBeVisible();
});

test('historia: la línea del camino se dibuja con el scroll y termina subrayando el botón', async ({ page }) => {
  await page.goto(RUTA);
  const tramos = page.locator('.camino');
  await expect(tramos).toHaveCount(6);
  const timelines = await page.evaluate(() =>
    ['.camino', '.final__giro', '.final__subrayado'].map(
      (sel) => document.querySelector(sel)?.getAnimations().map((a) => a.timeline?.constructor.name) ?? [],
    ),
  );
  for (const t of timelines) expect(t).toContain('ViewTimeline');

  // Todos los tramos en la misma x: la línea es una sola.
  const xs = await tramos.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().left)));
  expect(new Set(xs).size).toBe(1);

  // El último tramo llega hasta el borde inferior del botón, donde gira.
  const cta = page.locator('.final__cta');
  await cta.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, window.innerHeight));
  await page.waitForTimeout(200);
  const [ultimo, boton] = await Promise.all([
    tramos.last().evaluate((el) => (el as HTMLElement).offsetTop + (el as HTMLElement).offsetHeight),
    cta.evaluate((el) => {
      const s = el.closest('section')!;
      return el.getBoundingClientRect().bottom - s.getBoundingClientRect().top;
    }),
  ]);
  expect(Math.abs(ultimo - boton)).toBeLessThanOrEqual(1);
  const escalaFinal = await page.locator('.final__subrayado').evaluate((el) => getComputedStyle(el).scale);
  expect(['none', '1', '1 1']).toContain(escalaFinal);
});

test('historia: con movimiento reducido la línea y el subrayado ya están completos', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(`http://localhost:4321${RUTA}`);
  const activas = await page.evaluate(
    () =>
      ['.camino', '.final__giro', '.final__subrayado', '.mapa__costa', '.mapa__sello', '.tinta__trazo'].flatMap((sel) =>
        [...document.querySelectorAll(sel)].flatMap((el) => el.getAnimations()),
      ).length,
  );
  expect(activas).toBe(0);
  const escalas = await page.locator('.camino, .final__subrayado').evaluateAll((els) => els.map((el) => getComputedStyle(el).scale));
  for (const e of escalas) expect(e).toBe('none');
  await ctx.close();
});

test('historia: el mapa funciona sin JavaScript (cada punto lleva a su ficha)', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(`http://localhost:4321${RUTA}`);
  const puntos = page.locator('.mapa__punto');
  await expect(puntos).toHaveCount(6);
  for (const href of await puntos.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
    await expect(page.locator(href!)).toHaveCount(1);
  }
  await puntos.filter({ hasText: 'Daegu' }).click();
  await expect(page).toHaveURL(/#lugar-daegu$/);
  await expect(page.locator('#lugar-daegu')).toBeInViewport();
  await ctx.close();
});

test('historia: notas numeradas en orden de aparición y cada una con su fuente', async ({ page }) => {
  await page.goto(RUTA);
  const numeros = await page.locator('.relato sup.nota a').evaluateAll((as) => as.map((a) => Number(a.textContent)));
  expect(numeros.length).toBeGreaterThan(20);
  // La primera vez que aparece cada número, aparece en orden: 1, 2, 3…
  const primeras = numeros.filter((n, i) => numeros.indexOf(n) === i);
  expect(primeras).toEqual(primeras.map((_, i) => i + 1));
  const fuentes = await page.locator('.fuentes__lista > li').count();
  expect(Math.max(...numeros)).toBeLessThanOrEqual(fuentes);
  // Todas las fuentes listadas se citan en el relato (ninguna sobra).
  expect(new Set(numeros).size).toBe(fuentes);
});

test('historia: todo texto en coreano va marcado lang="ko" (y traducido al lado)', async ({ page }) => {
  await page.goto(RUTA);
  const sinMarca = await page.evaluate(() => {
    const hangul = /[ᄀ-ᇿ㄰-㆏가-힯]/;
    const malos: string[] = [];
    const walker = document.createTreeWalker(document.querySelector('main') ?? document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (hangul.test(n.textContent ?? '') && !n.parentElement?.closest('[lang="ko"]')) malos.push(n.textContent!.trim());
    }
    return malos;
  });
  expect(sinMarca).toEqual([]);
});

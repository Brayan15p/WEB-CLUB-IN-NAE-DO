import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('menú móvil: abre, navega con teclado y cierra con Esc', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Solo en móvil');
  await page.goto('/');
  const toggle = page.locator('summary.mobile-nav__toggle');
  await toggle.click();
  const panel = page.locator('.mobile-nav__panel');
  await expect(panel).toBeVisible();
  await expect(panel.getByRole('link', { name: 'Taekwondo' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('menús de escritorio (popover): abren, son accesibles y cierran con Esc', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Solo en escritorio');
  await page.goto('/hapkido/');
  for (const [boton, panel, enlace] of [
    ['Entrenar', '#menu-entrenar', 'Taekwondo'],
    ['El club', '#menu-club', 'Maestros'],
  ] as const) {
    const disparador = page.getByRole('button', { name: boton });
    await disparador.click();
    const menu = page.locator(panel);
    await expect(menu).toBeVisible();
    await expect(menu.getByRole('link', { name: new RegExp(`^${enlace}`) })).toBeVisible();
    const resultado = await new AxeBuilder({ page })
      .include(panel)
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(resultado.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
  }
});

test('el enlace "Saltar al contenido" es el primer foco y lleva al contenido', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Saltar al contenido' });
  await expect(skip).toBeFocused();
  await skip.press('Enter');
  await expect(page).toHaveURL(/#contenido$/);
});

test('CTA de clase de prueba lleva a WhatsApp con mensaje', async ({ page }) => {
  await page.goto('/clase-de-prueba/');
  const href = await page.getByRole('link', { name: /Escribir por WhatsApp/ }).getAttribute('href');
  expect(href).toMatch(/^https:\/\/wa\.me\/57\d{10}\?text=/);
});

test('preguntas frecuentes: el acordeón abre y cierra sin JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('http://localhost:4321/preguntas-frecuentes/');
  const primera = page.locator('.faq details').first();
  await primera.locator('summary').click();
  await expect(primera).toHaveAttribute('open', '');
  await ctx.close();
});

test('movimiento reducido: la portada no se anima', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('http://localhost:4321/');
  const anim = await page.locator('.hero__figure').evaluate((el) => getComputedStyle(el).animationName);
  expect(anim).toBe('none');
  await ctx.close();
});

test('sin JavaScript de framework en el cliente (presupuesto JS)', async ({ page }) => {
  const scripts: number[] = [];
  page.on('response', async (r) => {
    if (r.request().resourceType() === 'script') scripts.push((await r.body()).length);
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  const total = scripts.reduce((a, b) => a + b, 0);
  expect(total).toBeLessThan(50 * 1024);
});

test('el botón de clase de prueba se ve en el encabezado sin abrir el menú (también en móvil)', async ({ page }) => {
  await page.goto('/hapkido/');
  const cta = page.locator('.site-header__cta');
  await expect(cta).toBeVisible();
  expect(await cta.getAttribute('href')).toMatch(/^https:\/\/wa\.me\//);
  const caja = await cta.boundingBox();
  expect(caja?.height ?? 0).toBeGreaterThanOrEqual(24); // WCAG 2.2 · 2.5.8 tamaño mínimo del objetivo
  // Cabe en la cápsula: no hay desborde horizontal de la página.
  const desborde = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(desborde).toBe(false);
});

test('scroll: las animaciones ligadas al scroll están vivas (y el minificador no las rompió)', async ({ page }) => {
  await page.goto('/');
  const timelines = await page.evaluate(() => {
    const tipo = (sel: string) =>
      document.querySelector(sel)?.getAnimations().map((a) => a.timeline?.constructor.name) ?? [];
    return {
      katana: tipo('.katana__hoja'),
      tinta: tipo('.tinta__trazo'),
      progreso: tipo('.site-header__progress'),
      seccion: tipo('.section-head'),
      escena: tipo('.escena__marco'),
      manifiesto: tipo('.manifesto__text p'),
      cuenta: tipo('.proof__cuenta'),
      cinturon: tipo('.belt__swatch'),
    };
  });
  expect(timelines.katana).toContain('ViewTimeline');
  expect(timelines.tinta).toContain('ViewTimeline');
  expect(timelines.progreso).toContain('ScrollTimeline');
  expect(timelines.seccion).toContain('ViewTimeline');
  expect(timelines.escena).toContain('ViewTimeline');
  expect(timelines.manifiesto).toContain('ViewTimeline');
  expect(timelines.cuenta).toContain('ViewTimeline');
  expect(timelines.cinturon).toContain('ViewTimeline');
});

test('cifras: el contador termina en el valor real y los lectores de pantalla leen el número', async ({ page }) => {
  await page.goto('/');
  const cifra = page.locator('.proof__value').first();
  await expect(cifra).toContainText(/\d+\.º/);
  await cifra.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 200));
  await page.waitForTimeout(300);
  const fin = await page.locator('.proof__cuenta').first().evaluate((el) => getComputedStyle(el).getPropertyValue('--fin').trim());
  expect(Number(fin)).toBeGreaterThan(0);
});

test('encabezado: se aparta al bajar, vuelve al subir y nunca con el foco dentro', async ({ page }) => {
  await page.goto('/taekwondo/');
  const header = page.locator('.site-header');
  await page.evaluate(() => window.scrollTo(0, 1500));
  await page.waitForTimeout(100);
  await page.evaluate(() => window.scrollTo(0, 1900));
  await expect(header).toHaveAttribute('data-oculto', '');
  await page.evaluate(() => window.scrollTo(0, 1700));
  await expect(header).not.toHaveAttribute('data-oculto', '');
  await page.evaluate(() => window.scrollTo(0, 2200));
  await expect(header).toHaveAttribute('data-oculto', '');
  await page.locator('.site-header__cta').focus();
  await expect(header).not.toHaveAttribute('data-oculto', '');
});

test('scroll con movimiento reducido: todo se ve completo y quieto', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('http://localhost:4321/');
  const activas = await page.evaluate(() =>
    ['.katana__hoja', '.tinta__trazo', '.section-head', '.revela-3d', '.revela-corte', '.escena__marco', '.escena__frase', '.manifesto__text p', '.proof__cuenta', '.belt__swatch', '.page-header__ko'].flatMap(
      (sel) => [...document.querySelectorAll(sel)].flatMap((el) => el.getAnimations()),
    ).length,
  );
  expect(activas).toBe(0);
  await ctx.close();
});

test('saludo de entrada: sale una vez por sesión, no bloquea clics y luego desaparece', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/saludo/);
  // La capa no recibe clics: el botón del encabezado responde desde el primer momento.
  expect(await page.locator('div.saludo').evaluate((el) => getComputedStyle(el).pointerEvents)).toBe('none');
  await expect(page.locator('div.saludo')).toBeHidden({ timeout: 3000 });
  await page.reload();
  await expect(page.locator('html')).not.toHaveClass(/saludo/);
});

test('saludo con movimiento reducido: no aparece', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('http://localhost:4321/');
  await expect(page.locator('html')).not.toHaveClass(/saludo/);
  await expect(page.locator('div.saludo')).toBeHidden();
  await ctx.close();
});

// El saludo dura 0,9 s y la prueba de axe de la portada puede caer en cualquier instante. Por eso se
// congela la animación en varios momentos (incluidas la entrada y la salida del texto) y se mide en cada uno:
// mientras el texto se ve, debe verse con su contraste completo.
test('saludo: el texto cumple el contraste AA en cualquier instante de la animación', async ({ browser }) => {
  for (const t of [0, 60, 120, 200, 300, 380, 420, 500]) {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await page.goto('http://localhost:4321/', { waitUntil: 'commit' });
    await page.waitForSelector('div.saludo', { state: 'attached' });
    await page.evaluate((ms) => {
      for (const a of document.getAnimations()) {
        if (a.timeline instanceof DocumentTimeline) {
          a.pause();
          a.currentTime = ms;
        }
      }
    }, t);
    const resultado = await new AxeBuilder({ page })
      .include('div.saludo')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(resultado.violations.map((v) => `${t} ms → ${v.id}`)).toEqual([]);
    await ctx.close();
  }
});

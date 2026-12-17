import { test, expect, type Page } from '@playwright/test';

/**
 * Regresión visual (checklist de Fase 0 #94; TECHNICAL_ARCHITECTURE: capturas de Playwright).
 * Compara la primera pantalla de las páginas clave y el menú abierto con capturas de referencia
 * guardadas en tests/visual.spec.ts-snapshots/. Si un cambio altera el diseño sin querer, falla.
 *
 * - Con movimiento reducido: sin saludo de entrada ni animaciones de scroll, la captura es estable.
 * - Solo corre dentro de la imagen oficial de Playwright (mcr.microsoft.com/playwright:v1.63.0-noble),
 *   la misma aquí y en el CI (job `visual`). Fuera de ella el sistema renderiza el texto distinto
 *   (fuentes, hinting, antialiasing) y la comparación no vale, así que se omite con un aviso.
 *   Correr: `npm run build && npm run test:visual`. Requiere Docker.
 * - Tolerancia de 0,1 % de píxeles: con 1 % no se detectaba un índice con números duplicados
 *   (≈ 2.600 píxeles distintos en escritorio). Sigue absorbiendo el ruido del antialiasing.
 * - Cambio de diseño intencional: `npm run test:visual:actualizar` (usa `--update-snapshots=all`; sin `=all`
 *   solo reescribe las que fallan), revisar las imágenes nuevas y subirlas en el mismo commit.
 */
test.skip(
  !process.env['PW_IMAGEN_OFICIAL'],
  'La regresión visual solo vale dentro de la imagen oficial de Playwright: npm run test:visual (el CI la corre en el job "visual").',
);
test.use({ reducedMotion: 'reduce' });

async function preparar(page: Page, ruta: string) {
  await page.goto(ruta);
  await page.evaluate(() => document.fonts.ready);
  // Imágenes de la primera pantalla cargadas (la principal es eager).
  await page.waitForFunction(() =>
    [...document.images]
      .filter((img) => img.getBoundingClientRect().top < window.innerHeight)
      .every((img) => img.complete && img.naturalWidth > 0),
  );
}

// Las fotos (y el logo, que es un raster) se tapan con un bloque sólido: su tamaño y su posición se
// siguen comparando, pero no sus píxeles, porque decodificar y escalar una imagen da resultados
// distintos según el procesador (el CI difería hasta 26 % en la primera pantalla de Taekwondo).
// Lo que esta prueba vigila es el diseño: texto, colores, espacios, grilla y componentes.
const fotos = (page: Page) => [page.locator('img, picture, video, canvas')];
const opciones = (page: Page) =>
  ({ animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.001, mask: fotos(page), maskColor: '#7f7f7f' }) as const;

for (const [nombre, ruta] of [
  ['portada', '/'],
  ['taekwondo', '/taekwondo/'],
  ['hapkido', '/hapkido/'],
  ['clase-de-prueba', '/clase-de-prueba/'],
  ['el-club', '/el-club/'],
  ['glosario', '/glosario/'],
] as const) {
  test(`visual: primera pantalla de ${nombre}`, async ({ page }) => {
    await preparar(page, ruta);
    await expect(page).toHaveScreenshot(`${nombre}.png`, opciones(page));
  });
}

test('visual: pie de página', async ({ page }) => {
  await preparar(page, '/sede/');
  const pie = page.locator('footer.site-footer');
  await pie.scrollIntoViewIfNeeded();
  await expect(pie).toHaveScreenshot('pie.png', opciones(page));
});

test('visual: menú principal abierto', async ({ page, isMobile }) => {
  await preparar(page, '/sede/');
  if (isMobile) {
    await page.locator('summary.mobile-nav__toggle').click();
  } else {
    await page.locator('button[popovertarget="menu-entrenar"]').click();
  }
  await expect(page).toHaveScreenshot('menu.png', opciones(page));
});

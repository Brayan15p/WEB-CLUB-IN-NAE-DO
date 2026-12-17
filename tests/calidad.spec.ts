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
      // Sin variables de Vercel (local y CI) el origen es `site`. La imagen y la página comparten origen,
      // para que WhatsApp y Facebook no busquen la tarjeta en otro dominio (src/lib/origen.ts).
      expect(imagen).toMatch(/^https:\/\/innaedo\.com\//);
      expect(new URL((await meta('og:url'))!).origin).toBe(new URL(imagen!).origin);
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

    test('video y audio: subtítulos, transcripción y nada que suene solo', async ({ page }) => {
      await page.goto(ruta);
      expect(await page.evaluate(revisarMedios)).toEqual([]);
    });

    // La política de seguridad (CSP) tiene que dejar pasar todo lo legítimo: si un script o estilo
    // del sitio queda bloqueado, la página se rompe en silencio. Se recorre la página entera (carga
    // diferida y animaciones de scroll incluidas) y no debe haber ni una violación.
    test('seguridad (CSP): la política está activa y no bloquea nada del sitio', async ({ page }) => {
      await page.addInitScript(() => {
        const w = window as unknown as { violacionesCsp: string[] };
        w.violacionesCsp = [];
        document.addEventListener('securitypolicyviolation', (e) =>
          w.violacionesCsp.push(`${e.violatedDirective} → ${e.blockedURI || 'inline'}`),
        );
      });
      await page.goto(ruta);
      const csp = await page.locator('meta[http-equiv="content-security-policy"]').getAttribute('content');
      expect(csp).toContain("object-src 'none'");
      expect(csp).toContain("base-uri 'self'");
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 30));
        }
      });
      const violaciones = await page.evaluate(() => (window as unknown as { violacionesCsp: string[] }).violacionesCsp);
      expect(violaciones).toEqual([]);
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

/**
 * Regla de medios (MASTER §12 y QUALITY_CHECKLIST B; WCAG 1.2.1, 1.2.2, 1.4.2 y 2.2.2):
 * - Un video con contenido lleva subtítulos en español (<track kind="captions" srclang="es">) y controles.
 * - Un video decorativo (sin pista de audio útil) se marca aria-hidden="true", va en silencio y no tiene controles.
 * - Nada arranca con sonido: autoplay solo con muted.
 * - Un audio lleva controles y un enlace a su transcripción (aria-describedby o data-transcripcion).
 * - Un iframe (video incrustado, mapa) lleva title.
 * Devuelve la lista de incumplimientos; vacía = cumple.
 */
function revisarMedios(): string[] {
  const fallas: string[] = [];
  const nombre = (el: Element) => el.outerHTML.slice(0, 80);
  for (const v of document.querySelectorAll('video')) {
    const decorativo = v.getAttribute('aria-hidden') === 'true';
    if (v.autoplay && !v.muted && !v.hasAttribute('muted')) fallas.push(`suena solo: ${nombre(v)}`);
    if (decorativo) {
      if (!v.hasAttribute('muted')) fallas.push(`decorativo sin muted: ${nombre(v)}`);
      if (v.controls) fallas.push(`decorativo con controles: ${nombre(v)}`);
      continue;
    }
    if (!v.controls) fallas.push(`sin controles: ${nombre(v)}`);
    const subtitulos = v.querySelector('track[kind="captions"][srclang="es"], track[kind="subtitles"][srclang="es"]');
    if (!subtitulos) fallas.push(`sin subtítulos en español: ${nombre(v)}`);
  }
  for (const a of document.querySelectorAll('audio')) {
    if (a.autoplay) fallas.push(`audio que suena solo: ${nombre(a)}`);
    if (!a.controls) fallas.push(`audio sin controles: ${nombre(a)}`);
    if (!a.hasAttribute('aria-describedby') && !a.hasAttribute('data-transcripcion')) fallas.push(`audio sin transcripción: ${nombre(a)}`);
  }
  for (const f of document.querySelectorAll('iframe')) {
    if (!f.getAttribute('title')?.trim()) fallas.push(`iframe sin title: ${nombre(f)}`);
  }
  return fallas;
}

test('regla de medios: detecta lo que incumple y deja pasar lo correcto', async ({ page }) => {
  await page.setContent(`
    <video controls src="a.mp4"><track kind="captions" srclang="es" src="a.vtt"></video>
    <video aria-hidden="true" muted autoplay loop playsinline src="b.mp4"></video>
    <audio controls data-transcripcion="#t" src="c.mp3"></audio>
    <iframe title="Mapa" src="about:blank"></iframe>`);
  expect(await page.evaluate(revisarMedios)).toEqual([]);

  await page.setContent(`
    <video autoplay src="a.mp4"></video>
    <video controls src="b.mp4"><track kind="captions" srclang="en" src="b.vtt"></video>
    <audio src="c.mp3"></audio>
    <iframe src="about:blank"></iframe>`);
  const fallas = await page.evaluate(revisarMedios);
  for (const esperada of ['suena solo', 'sin controles', 'sin subtítulos en español', 'audio sin controles', 'audio sin transcripción', 'iframe sin title']) {
    expect(fallas.some((f) => f.startsWith(esperada)), esperada).toBe(true);
  }
});

/**
 * Astro borra el espacio cuando un texto termina en un salto de línea y la línea siguiente empieza con
 * un enlace o un énfasis: "según su⏎<a>política</a>" se publica como "según supolítica". Pasó en el
 * formulario y en /hapkido/. Arreglo: terminar la línea con {' '}.
 */
test('espacios: ningún texto queda pegado a un enlace o énfasis por un salto de línea', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const { join } = await import('node:path');
  const archivos = (readdirSync('src', { recursive: true }) as string[]).filter((f) => f.endsWith('.astro'));
  const pegados: string[] = [];
  for (const archivo of archivos) {
    const lineas = readFileSync(join('src', archivo), 'utf8').split('\n').map((l) => l.trim());
    lineas.forEach((l, i) => {
      const sig = lineas[i + 1] ?? '';
      const textoAntes = /[\p{L}\p{N},.;:)]$/u.test(l) && !l.startsWith('//') && !l.startsWith('*') && !l.startsWith('/*');
      if (textoAntes && /^(<(a|i|em|span|strong|abbr|b)[\s>])/.test(sig)) pegados.push(`${archivo}:${i + 1}: …${l.slice(-30)}⏎${sig.slice(0, 30)}`);
      if (/<\/(a|i|em|span|strong|abbr|b)>$/.test(l) && /^[\p{L}\p{N}(]/u.test(sig)) pegados.push(`${archivo}:${i + 1}: …${l.slice(-30)}⏎${sig.slice(0, 30)}`);
    });
  }
  expect(pegados).toEqual([]);
});

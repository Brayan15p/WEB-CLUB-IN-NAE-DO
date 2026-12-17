import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { paginas, paginasNoIndexadas } from './paginas';

/**
 * Las fuentes van recortadas a lo que el sitio usa (scripts/fuentes/generar.py, fase 9). Esta prueba avisa si una
 * página se sale del recorte: un carácter que no está (se vería con la fuente del sistema) o un peso fuera del rango.
 * Si falla, se agrega el carácter o el peso en el script y se vuelven a generar los archivos; no se edita el JSON.
 */
const cobertura = JSON.parse(readFileSync('src/assets/fonts/cobertura.json', 'utf8')) as {
  caracteres: string;
  pesos: Record<string, [number, number]>;
};
const permitidos = new Set(cobertura.caracteres);
/** El coreano usa a propósito la fuente del sistema (--font-korean). Los espacios no necesitan glifo. */
const ignorados = /[\sᄀ-ᇿ㄰-㆏가-힯]/u;

const rutas = [...new Set([...paginas(), ...paginasNoIndexadas])];

test.beforeEach(() => test.skip(test.info().project.name !== 'escritorio', 'El texto es el mismo en ambos proyectos'));

for (const ruta of rutas) {
  test(`fuentes dentro del recorte: ${ruta}`, async ({ page }) => {
    await page.goto(ruta);
    // Los menús y desplegables también tienen texto con estas fuentes.
    await page.evaluate(() => {
      document.querySelectorAll<HTMLElement>('[popover]').forEach((p) => {
        try {
          p.showPopover();
        } catch {
          /* ya abierto */
        }
      });
      document.querySelectorAll('details').forEach((d) => (d.open = true));
    });
    const usos = await page.evaluate((familias) => {
      const out: { familia: string; peso: number; estilo: string; texto: string; elemento: string }[] = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const el = n.parentElement;
        const texto = n.textContent?.trim();
        if (!el || !texto || !el.getClientRects().length || el.closest('script, style')) continue;
        const cs = getComputedStyle(el);
        const familia = cs.fontFamily.split(',')[0]!.replace(/["']/g, '').trim();
        if (!familias.includes(familia)) continue;
        out.push({ familia, peso: Number(cs.fontWeight), estilo: cs.fontStyle, texto, elemento: `<${el.tagName.toLowerCase()} class="${el.className}">` });
      }
      return out;
    }, Object.keys(cobertura.pesos));

    expect(usos.length, 'la página usa las fuentes del sitio').toBeGreaterThan(0);
    const fuera = new Set<string>();
    const pesosMal = new Set<string>();
    for (const u of usos) {
      for (const c of u.texto) {
        if (!permitidos.has(c) && !ignorados.test(c)) fuera.add(`"${c}" U+${c.codePointAt(0)!.toString(16).toUpperCase()} en ${u.elemento} (${u.familia})`);
      }
      const [min, max] = cobertura.pesos[u.familia]!;
      if (u.peso < min || u.peso > max) pesosMal.add(`${u.familia} ${u.peso} en ${u.elemento}`);
    }
    expect([...fuera], 'caracteres que no están en el recorte').toEqual([]);
    expect([...pesosMal], 'pesos fuera del rango del recorte').toEqual([]);
  });
}

test('ninguna página pide fuentes que no sean las recortadas', async ({ page }) => {
  const fuentes = new Set<string>();
  page.on('request', (r) => {
    if (r.resourceType() === 'font') fuentes.add(new URL(r.url()).pathname.replace(/\.[\w-]{8}\.woff2$/, '.woff2'));
  });
  for (const ruta of ['/', '/maestros/jose-mauricio-rodriguez/', '/glosario/', '/taekwondo/']) {
    await page.goto(ruta);
    await page.evaluate(() => document.fonts.ready);
  }
  for (const f of fuentes) expect(f).toMatch(/^\/_astro\/(big-shoulders-display|schibsted-grotesk|newsreader-400-(normal|italic))\.woff2$/);
  // La cursiva serif es real: el navegador ya no la fabrica inclinando la redonda.
  expect(fuentes).toContain('/_astro/newsreader-400-italic.woff2');
});

test('el logo del encabezado no compite con la foto principal', async ({ page }) => {
  // Con prioridad alta, Lighthouse lo contaba en la ruta crítica y el LCP de /taekwondo/ saltaba de 1,96 a 2,04 s.
  await page.goto('/taekwondo/');
  await expect(page.locator('header.site-header .site-header__brand img')).toHaveAttribute('fetchpriority', 'low');
  await expect(page.locator('.page-header__photo img')).toHaveAttribute('fetchpriority', 'high');
});

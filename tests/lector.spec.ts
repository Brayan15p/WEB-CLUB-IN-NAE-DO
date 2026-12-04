import { test, expect } from '@playwright/test';
import { paginas, paginasNoIndexadas } from './paginas';

/**
 * Lo que oye un lector de pantalla (TalkBack, VoiceOver) cuando navega por títulos, regiones y la lista de
 * enlaces. axe revisa reglas sueltas; esto revisa la estructura completa de cada página. No reemplaza la prueba
 * con una persona (docs/research/PRUEBA_LECTOR_PANTALLA.md), pero evita que lleguen a ella errores obvios.
 */
const rutas = [...new Set([...paginas(), ...paginasNoIndexadas])];

for (const ruta of rutas) {
  test(`lector de pantalla: ${ruta}`, async ({ page }) => {
    await page.goto(ruta);
    const r = await page.evaluate(() => {
      const oculto = (e: Element) => !!e.closest('[aria-hidden="true"], [hidden]');
      const nombre = (e: Element) => {
        const ids = e.getAttribute('aria-labelledby');
        const porIds = ids ? ids.split(' ').map((i) => document.getElementById(i)?.textContent ?? '').join(' ') : '';
        const alts = [...e.querySelectorAll('img[alt]')].map((i) => i.getAttribute('alt')).join(' ');
        return (e.getAttribute('aria-label') || porIds || `${e.textContent ?? ''} ${alts}`).replace(/\s+/g, ' ').trim();
      };
      const titulos = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter((h) => !oculto(h));
      const niveles = titulos.map((h) => Number(h.tagName[1]));
      const saltos = niveles.flatMap((n, i) =>
        i > 0 && n > niveles[i - 1]! + 1 ? [`h${niveles[i - 1]} → h${n} "${nombre(titulos[i]!).slice(0, 50)}"`] : [],
      );
      const interactivos = [...document.querySelectorAll('a[href], button')].filter((e) => !oculto(e));
      const sinNombre = interactivos.filter((e) => !nombre(e)).map((e) => e.outerHTML.slice(0, 100));
      const genericos = interactivos
        .map(nombre)
        .filter((n) => /^(aquí|clic aquí|haz clic aquí|ver más|leer más|más|saber más|click)$/i.test(n));
      const destinos = new Map<string, Set<string>>();
      for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
        if (oculto(a)) continue;
        const n = nombre(a).toLowerCase();
        if (!destinos.has(n)) destinos.set(n, new Set());
        destinos.get(n)!.add(a.getAttribute('href')!);
      }
      const ambiguos = [...destinos].filter(([, s]) => s.size > 1).map(([n]) => n);
      // Un landmark se nombra con aria-label o aria-labelledby; nunca por su contenido.
      const navs = [...document.querySelectorAll('nav')].map((n) =>
        n.hasAttribute('aria-label') || n.hasAttribute('aria-labelledby') ? nombre(n) : '',
      );
      return {
        h1: niveles.filter((n) => n === 1).length,
        saltos,
        titulosVacios: titulos.filter((h) => !nombre(h)).length,
        sinNombre,
        genericos,
        ambiguos,
        navs,
        main: document.querySelectorAll('main').length,
      };
    });
    expect(r.h1, 'un solo h1').toBe(1);
    expect(r.main, 'una sola región principal').toBe(1);
    expect(r.saltos, 'los títulos no saltan niveles').toEqual([]);
    expect(r.titulosVacios, 'ningún título vacío').toBe(0);
    expect(r.sinNombre, 'todo enlace y botón tiene nombre').toEqual([]);
    expect(r.genericos, 'ningún enlace genérico ("ver más")').toEqual([]);
    expect(r.ambiguos, 'enlaces con el mismo nombre van al mismo destino').toEqual([]);
    expect(r.navs.every(Boolean), 'cada <nav> tiene nombre').toBe(true);
    expect(new Set(r.navs).size, 'los <nav> tienen nombres distintos').toBe(r.navs.length);
  });
}

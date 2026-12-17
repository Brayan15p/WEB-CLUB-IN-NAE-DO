import { test, expect, type Page } from '@playwright/test';
import { paginas, paginasNoIndexadas } from './paginas';

/**
 * Regresión móvil (fase 10): en celulares de 320 a 412 px ninguna página
 *  - se desborda a lo ancho (scroll horizontal),
 *  - parte una palabra a la mitad entre dos renglones (p. ej. "PERSEVERANCI / A"),
 *  - tiene objetivos táctiles de menos de 24 × 24 px (WCAG 2.2, 2.5.8; los enlaces dentro de una frase están exentos),
 *  - tiene campos de texto con letra de menos de 16 px (iOS hace zoom al enfocarlos).
 * Corre solo en el proyecto "movil" (playwright.config.ts la excluye de escritorio): el ancho se cambia dentro de la prueba.
 */
const todas = [...new Set([...paginas(), ...paginasNoIndexadas, '/no-existe/'])];
const ANCHOS = [320, 360, 390, 412];

async function revisar(page: Page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const desc = (el: Element) =>
      `${el.tagName.toLowerCase()}.${[...el.classList].filter((c) => !c.startsWith('astro')).slice(0, 2).join('.')} "${(el.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`;
    const visible = (el: Element) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const enDetailsCerrado = !!el.closest('details:not([open])') && !el.closest('summary');
      return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && !enDetailsCerrado && !el.closest('[hidden], [inert], .visually-hidden');
    };

    // Desborde: la página se puede arrastrar a lo ancho. Se nombra el elemento culpable para corregirlo rápido.
    const desborde: string[] = [];
    if (document.documentElement.scrollWidth > vw) {
      const recortado = (el: Element) => {
        for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (/(hidden|clip|auto|scroll)/.test(getComputedStyle(p).overflowX)) return true;
        return false;
      };
      const culpables = [...document.body.querySelectorAll('*')].filter((el) => el.getBoundingClientRect().right > vw + 0.5 && !recortado(el));
      desborde.push(`scrollWidth ${document.documentElement.scrollWidth} > ${vw}: ${culpables.slice(0, 3).map(desc).join(' | ')}`);
    }

    const partidas: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const el = n.parentElement;
      if (!el || el.closest('script, style, svg') || !visible(el)) continue;
      const texto = n.textContent ?? '';
      const re = /[\p{L}\p{N}][\p{L}\p{N}'’.,]*/gu;
      for (let m = re.exec(texto); m; m = re.exec(texto)) {
        if (m[0].length < 3) continue;
        const rango = document.createRange();
        rango.setStart(n, m.index);
        rango.setEnd(n, m.index + m[0].length);
        const renglones = new Set([...rango.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top)));
        if (renglones.size > 1) partidas.push(`${desc(el)} → "${m[0]}"`);
      }
    }

    const toque: string[] = [];
    const letra: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, summary, [role=button]')) {
      if (!visible(el)) continue;
      const enFrase = getComputedStyle(el).display === 'inline' && !!el.closest('p, li, dd, td, figcaption, blockquote, label') && !el.closest('nav');
      // Casillas y radios: el objetivo es la etiqueta que las envuelve.
      const objetivo = el instanceof HTMLInputElement && ['radio', 'checkbox'].includes(el.type) ? (el.closest('label') ?? el) : el;
      const r = objetivo.getBoundingClientRect();
      if ((r.width < 24 || r.height < 24) && !enFrase) toque.push(`${desc(objetivo)} ${Math.round(r.width)}×${Math.round(r.height)}`);
      const esCampo = (el instanceof HTMLInputElement && !['radio', 'checkbox', 'hidden', 'submit'].includes(el.type)) || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement;
      if (esCampo && parseFloat(getComputedStyle(el).fontSize) < 16) letra.push(`${desc(el)} ${getComputedStyle(el).fontSize}`);
    }
    return { desborde, partidas: [...new Set(partidas)], toque: [...new Set(toque)], letra };
  });
}

for (const ruta of todas) {
  test(`móvil ${ruta}: sin desborde, sin palabras partidas, toques ≥ 24 px y campos ≥ 16 px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const fallas: string[] = [];
    for (const ancho of ANCHOS) {
      await page.setViewportSize({ width: ancho, height: 800 });
      await page.goto(ruta);
      await page.evaluate(() => document.fonts.ready);
      // Preguntas y recuadros abiertos (el texto escondido también debe caber). El menú se abre aparte, con un toque.
      await page.evaluate(() => document.querySelectorAll<HTMLDetailsElement>('details:not(.mobile-nav)').forEach((d) => (d.open = true)));
      const r = await revisar(page);
      for (const [tipo, lista] of Object.entries(r)) for (const x of lista) fallas.push(`${ancho}px ${tipo}: ${x}`);
      const menu = page.locator('.mobile-nav__toggle');
      if (await menu.isVisible()) {
        await menu.click();
        await expect(page.locator('.mobile-nav__panel')).toBeVisible();
        const m = await revisar(page);
        for (const [tipo, lista] of Object.entries(m)) for (const x of lista) fallas.push(`${ancho}px menú abierto ${tipo}: ${x}`);
      }
    }
    expect(fallas).toEqual([]);
  });
}

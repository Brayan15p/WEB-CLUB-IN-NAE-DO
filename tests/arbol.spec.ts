import { test, expect } from '@playwright/test';
import { existsSync } from 'node:fs';
import { paginas, paginasPrototipo } from './paginas';
import { arbolDesdeMenu, codificar, decodificar, resumir, tareas, type Nodo, type Respuesta } from '../src/lib/arbol';
import { menu } from '../src/data/navegacion';

/**
 * Prueba de árbol sin moderador (/prueba-de-uso/, PRUEBAS_CON_USUARIOS §3b).
 * La lógica pura corre siempre; la página solo existe con PROTOTIPOS=1 y nunca en producción.
 */

const RUTA = '/prueba-de-uso/';
const hayPrototipos = paginasPrototipo().length > 0;
const arbol = arbolDesdeMenu(menu({ hayRevista: false }));
const hojas = (ns: Nodo[]): Nodo[] => ns.flatMap((n) => (n.hijos ? hojas(n.hijos) : [n]));

test.describe('lógica', () => {
  test.beforeEach(() => test.skip(test.info().project.name !== 'escritorio', 'Lógica pura: basta un proyecto'));

  test('cada tarea tiene respuestas que existen en el árbol', () => {
    const ids = new Set(hojas(arbol).map((h) => h.id));
    const raices = new Set(arbol.map((n) => n.id));
    for (const t of tareas) {
      for (const d of t.destinos) expect(ids, `tarea ${t.n}: ${d}`).toContain(d);
      for (const r of t.primerClic) expect(raices, `tarea ${t.n}: ${r}`).toContain(r);
    }
  });

  test('codificar y decodificar dan lo mismo, aunque WhatsApp agregue texto alrededor', () => {
    const respuestas: Respuesta[] = [
      { n: 2, primera: 'entrenar', destino: 'horarios-y-precios', segundos: 9, vueltas: false },
      { n: 1, primera: 'club', destino: 'taekwondo#ninos', segundos: 31, vueltas: true },
      { n: 3, primera: null, destino: null, segundos: 12, vueltas: false },
    ];
    const texto = codificar('padres', respuestas);
    expect(texto).toContain('1: club > taekwondo#ninos · 31 s · con vueltas');
    expect(texto).toContain('3: (no sé) · 12 s · directo');
    const pegado = `[4/12, 10:02] +57 300: ${texto}\n[4/12, 10:05] +57 311: ${codificar('jovenes', respuestas.slice(0, 1))}\nGracias!`;
    const [a, b] = decodificar(pegado);
    expect(a!.grupo).toBe('padres');
    expect(a!.respuestas).toEqual([...respuestas].sort((x, y) => x.n - y.n));
    expect(b!.grupo).toBe('jovenes');
    expect(b!.respuestas).toHaveLength(1);
  });

  test('resumir cuenta aciertos, primer clic, respuestas directas y la mediana', () => {
    const r = (destino: string | null, primera: string | null, segundos: number, vueltas = false): Respuesta => ({
      n: 1,
      primera,
      destino,
      segundos,
      vueltas,
    });
    const [t1] = resumir([
      { grupo: 'padres', respuestas: [r('taekwondo#ninos', 'entrenar', 10)] },
      { grupo: 'padres', respuestas: [r('taekwondo#ninos', 'club', 20, true)] },
      { grupo: 'jovenes', respuestas: [r('hapkido', 'entrenar', 30)] },
      { grupo: 'club', respuestas: [r(null, null, 40)] },
    ]);
    expect(t1).toMatchObject({ n: 1, personas: 4, destino: 50, primerClic: 50, directo: 75, medianaSegundos: 25 });
  });
});

test('producción: la prueba no existe ni entra al sitemap', () => {
  test.skip(hayPrototipos, 'Build con prototipos');
  expect(existsSync(`dist${RUTA}index.html`)).toBe(false);
  expect(paginas()).not.toContain(RUTA);
});

test.describe('página', () => {
  test.skip(!hayPrototipos, 'Build sin prototipos (PROTOTIPOS=1 los incluye)');

  test('noindex, fuera del sitemap y sin el menú real a la vista', async ({ page }) => {
    await page.goto(RUTA);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    expect(paginas()).not.toContain(RUTA);
    await expect(page.locator('header.site-header, footer')).toHaveCount(0);
  });

  test('el árbol usa las mismas etiquetas y enlaces que el encabezado', async ({ page }) => {
    await page.goto('/');
    const header = page.locator('header.site-header');
    for (const h of hojas(arbol)) {
      if (h.id === 'whatsapp') {
        await expect(header.locator('.site-header__cta')).toHaveText('Clase de prueba (WhatsApp)');
        continue;
      }
      const [ruta, ancla] = h.id.split('#');
      if (ancla) continue; // secciones de una página: se revisan abajo
      await expect(header.locator(`a[href="/${ruta}/"]`).filter({ hasText: h.label }).first(), h.id).toBeAttached();
    }
    // Las secciones de Taekwondo existen en su página.
    await page.goto('/taekwondo/');
    for (const id of ['ninos', 'jovenes-y-adultos', 'competencia']) await expect(page.locator(`#${id}`)).toBeAttached();
  });

  test('flujo completo: 7 tareas, "No sé", resultado y enlace a WhatsApp', async ({ page, context }) => {
    test.skip(test.info().project.name !== 'escritorio', 'Un proyecto basta para el flujo');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(RUTA);

    // Sin grupo no empieza.
    await page.getByRole('button', { name: 'Empezar' }).click();
    await expect(page.locator('#tarea')).toBeHidden();
    await page.getByLabel('Soy mamá o papá y no conozco el club').check();
    await page.getByRole('button', { name: 'Empezar' }).click();

    const confirmar = page.getByRole('button', { name: 'Lo buscaría aquí' });
    for (let k = 1; k <= 7; k++) {
      await expect(page.locator('#tarea-contador')).toHaveText(`Tarea ${k} de 7`);
      const titulo = page.locator('#tarea-titulo');
      await expect(titulo).toBeFocused();
      const texto = (await titulo.textContent()) ?? '';
      const tarea = tareas.find((t) => t.texto === texto)!;
      expect(tarea, texto).toBeTruthy();
      if (tarea.n === 5) {
        await page.getByRole('button', { name: 'No sé' }).click();
        continue;
      }
      await expect(confirmar).toBeDisabled();
      if (tarea.n === 1) {
        // Abre "El club" primero (una vuelta) y luego encuentra Niños en Entrenar > Taekwondo.
        await page.getByRole('button', { name: 'El club', exact: true }).click();
        await page.getByRole('button', { name: 'Entrenar', exact: true }).click();
        const tkd = page.getByRole('button', { name: 'Taekwondo', exact: true });
        await expect(tkd).toHaveAttribute('aria-expanded', 'false');
        await tkd.click();
        await expect(tkd).toHaveAttribute('aria-expanded', 'true');
        await page.getByRole('button', { name: 'Niños', exact: true }).click();
      } else if (tarea.n === 7) {
        await page.getByRole('button', { name: 'Cómo llegar', exact: true }).first().click();
      } else {
        await page.getByRole('button', { name: 'Entrenar', exact: true }).click();
        await page.getByRole('button', { name: 'Horarios y precios', exact: true }).click();
      }
      await expect(page.locator('.arbol__nodo[aria-pressed="true"]')).toHaveCount(1);
      await confirmar.click();
    }

    const final = page.getByRole('heading', { name: '¡Gracias!' });
    await expect(final).toBeFocused();
    const resultado = (await page.locator('#resultado').textContent()) ?? '';
    const [persona] = decodificar(resultado);
    expect(persona!.grupo).toBe('padres');
    expect(persona!.respuestas.map((r) => r.n)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(persona!.respuestas[0]).toMatchObject({ primera: 'club', destino: 'taekwondo#ninos', vueltas: true });
    expect(persona!.respuestas[4]).toMatchObject({ primera: null, destino: null });
    expect(persona!.respuestas[6]).toMatchObject({ primera: 'sede', destino: 'sede', vueltas: false });
    // Nada personal en el resultado: solo el encabezado, el grupo y las 7 líneas.
    expect(resultado.split('\n')).toHaveLength(9);

    const href = await page.getByRole('link', { name: 'Enviar al club por WhatsApp' }).getAttribute('href');
    expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(decodeURIComponent(href!.split('?text=')[1]!)).toBe(resultado);

    await page.getByRole('button', { name: 'Copiar resultado' }).click();
    await expect(page.getByRole('status')).toHaveText(/Copiado/);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(resultado);
  });
});

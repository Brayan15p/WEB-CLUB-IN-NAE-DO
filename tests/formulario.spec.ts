import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import ts from 'typescript';
import AxeBuilder from '@axe-core/playwright';
import { validarSolicitud, mensajeWhatsApp, normalizarTelefono } from '../src/lib/solicitud';
import { crearManejador, TIEMPO_MINIMO_MS } from '../api/clase-de-prueba';

const valida = { nombre: 'Ana María Pérez', telefono: '321 000 0000', edad: '9', programa: 'taekwondo', horario: 'tarde', autoriza: true };

// ── Contrato de datos (lo comparten navegador y servidor) ────────────────────────────────────────
test.describe('solicitud: validación', () => {
  test('acepta una solicitud correcta y normaliza el teléfono', () => {
    const r = validarSolicitud({ ...valida, telefono: '+57 (321) 000-0000' });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.solicitud).toEqual({ nombre: 'Ana María Pérez', telefono: '3210000000', edad: 9, programa: 'taekwondo', horario: 'tarde' });
  });

  test('sin autorización expresa no pasa (casilla no premarcada)', () => {
    for (const autoriza of [undefined, false, '', 'no']) {
      const r = validarSolicitud({ ...valida, autoriza });
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.errores.autoriza).toBeTruthy();
    }
  });

  test('cada campo inválido dice qué corregir', () => {
    const r = validarSolicitud({ nombre: '1', telefono: '12345', edad: '150', programa: 'karate', horario: 'madrugada' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errores).sort()).toEqual(['autoriza', 'edad', 'horario', 'nombre', 'programa', 'telefono']);
  });

  test('el mensaje de WhatsApp de respaldo lleva los datos sin el teléfono', () => {
    const m = mensajeWhatsApp({ nombre: 'Ana', programa: 'hapkido', edad: 30, horario: 'noche', telefono: '3210000000' });
    expect(m).toContain('Hapkido');
    expect(m).toContain('30 años');
    expect(m).not.toContain('3210000000');
    expect(normalizarTelefono('57 3210000000')).toBe('3210000000');
  });
});

// ── Endpoint (función de Vercel) con un proveedor de correo simulado ─────────────────────────────
function preparar(entorno: Record<string, string> = { RESEND_API_KEY: 'prueba', CONSULTAS_DESDE: 'Web <web@ejemplo.org>' }, estado = 200) {
  const enviados: { url: string; cuerpo: Record<string, unknown> }[] = [];
  let reloj = 1_000_000;
  const manejar = crearManejador({
    entorno,
    enviar: (async (url: string, init: RequestInit) => {
      enviados.push({ url, cuerpo: JSON.parse(String(init.body)) });
      return new Response('{}', { status: estado });
    }) as typeof fetch,
    ahora: () => reloj,
  });
  const pedir = (datos: Record<string, unknown>, ip = '1.1.1.1') => {
    reloj += 10_000;
    return manejar(
      new Request('https://innaedo.com/api/clase-de-prueba', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
        body: JSON.stringify(datos),
      }),
    );
  };
  return { pedir, enviados, ahora: () => reloj };
}

test.describe('solicitud: endpoint', () => {
  test('envía el correo al club con la prueba de la autorización', async () => {
    const { pedir, enviados } = preparar();
    const r = await pedir(valida);
    expect(r.status).toBe(200);
    expect(enviados).toHaveLength(1);
    expect(enviados[0]!.url).toBe('https://api.resend.com/emails');
    const texto = String(enviados[0]!.cuerpo['text']);
    expect(texto).toContain('3210000000');
    expect(texto).toMatch(/Autorización de tratamiento de datos: sí, otorgada el \d{4}-\d{2}-\d{2}T/);
    expect(texto).toContain('política de tratamiento versión');
  });

  test('rechaza datos inválidos con errores por campo y no envía nada', async () => {
    const { pedir, enviados } = preparar();
    const r = await pedir({ ...valida, autoriza: false });
    expect(r.status).toBe(400);
    expect((await r.json()).errores.autoriza).toBeTruthy();
    expect(enviados).toHaveLength(0);
  });

  test('robots: el campo trampa y el envío instantáneo se descartan en silencio', async () => {
    const { pedir, enviados, ahora } = preparar();
    expect((await pedir({ ...valida, sitio_web: 'http://spam.example' })).status).toBe(200);
    expect((await pedir({ ...valida, t: ahora() + 10_000 - TIEMPO_MINIMO_MS / 2 })).status).toBe(200);
    expect(enviados).toHaveLength(0);
  });

  test('límite por IP: la sexta solicitud seguida se frena', async () => {
    const { pedir } = preparar();
    for (let i = 0; i < 5; i++) expect((await pedir(valida, '9.9.9.9')).status).toBe(200);
    expect((await pedir(valida, '9.9.9.9')).status).toBe(429);
    expect((await pedir(valida, '8.8.8.8')).status).toBe(200);
  });

  test('sin configuración de correo responde 503 (el formulario ofrece WhatsApp)', async () => {
    const { pedir, enviados } = preparar({});
    expect((await pedir(valida)).status).toBe(503);
    expect(enviados).toHaveLength(0);
  });

  test('si el proveedor de correo falla responde 502', async () => {
    const { pedir } = preparar(undefined, 500);
    expect((await pedir(valida)).status).toBe(502);
  });

  test('sin JavaScript (envío clásico) redirige a la confirmación', async () => {
    const manejar = crearManejador({
      entorno: { RESEND_API_KEY: 'x', CONSULTAS_DESDE: 'Web <web@ejemplo.org>' },
      enviar: (async () => new Response('{}')) as typeof fetch,
      ahora: () => 1,
    });
    const cuerpo = new URLSearchParams({ nombre: 'Ana', telefono: '3210000000', edad: '30', programa: 'hapkido', horario: 'cualquiera', autoriza: 'si' });
    const r = await manejar(new Request('https://innaedo.com/api/clase-de-prueba', { method: 'POST', body: cuerpo }));
    expect(r.status).toBe(303);
    expect(r.headers.get('location')).toBe('https://innaedo.com/clase-de-prueba/recibido/');
  });
});

// Vercel compila cada archivo de `api/` por separado y lo corre en Node como ESM ("type": "module").
// Ahí un import relativo sin extensión no resuelve y la función falla antes de ejecutarse (500 sin logs),
// aunque Astro y Playwright sí lo resuelvan. Esta prueba carga la función igual que Vercel.
test('solicitud: la función carga en Node como en Vercel (imports con extensión)', async ({}, testInfo) => {
  const destino = testInfo.outputPath('funcion');
  const pendientes = ['api/clase-de-prueba.ts'];
  const vistos = new Set<string>();
  while (pendientes.length) {
    const archivo = pendientes.pop()!;
    if (vistos.has(archivo)) continue;
    vistos.add(archivo);
    const fuente = readFileSync(archivo, 'utf8');
    for (const [, ruta] of fuente.matchAll(/from '(\.{1,2}\/[^']+)'/g)) {
      expect(ruta, `${archivo}: import relativo sin ".js"`).toMatch(/\.js$/);
      pendientes.push(normalize(join(dirname(archivo), ruta!.replace(/\.js$/, '.ts'))));
    }
    const { outputText } = ts.transpileModule(fuente, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, verbatimModuleSyntax: false },
    });
    const salida = join(destino, archivo.replace(/\.ts$/, '.js'));
    mkdirSync(dirname(salida), { recursive: true });
    writeFileSync(salida, outputText);
  }
  writeFileSync(join(destino, 'package.json'), '{"type":"module"}');
  const guion = `const m = await import(${JSON.stringify(join(destino, 'api/clase-de-prueba.js'))});
    const r = await m.POST(new Request('https://x/api', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }));
    console.log(r.status);`;
  const estado = execFileSync(process.execPath, ['--input-type=module', '-e', guion], { encoding: 'utf8', env: {} }).trim();
  expect(estado).toBe('400');
});

// ── Experiencia en el navegador ─────────────────────────────────────────────────────────────────
test.describe('solicitud: formulario en la página', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/clase-de-prueba/#formulario');
  });

  test('la autorización no viene marcada y los campos tienen etiqueta visible', async ({ page }) => {
    await expect(page.getByRole('checkbox', { name: /Autorizo/ })).not.toBeChecked();
    for (const nombre of ['Tu nombre', 'Celular o WhatsApp', 'Edad de quien va a entrenar']) {
      await expect(page.getByLabel(nombre, { exact: true })).toBeVisible();
    }
  });

  test('errores: resumen con foco, cada campo marcado y explicado, y sin violaciones de axe', async ({ page }) => {
    await page.getByRole('button', { name: 'Pedir mi clase de prueba' }).click();
    const resumen = page.locator('[data-resumen]');
    await expect(resumen).toBeFocused();
    await expect(resumen.getByRole('link')).toHaveCount(5);
    const nombre = page.getByLabel('Tu nombre', { exact: true });
    await expect(nombre).toHaveAttribute('aria-invalid', 'true');
    await expect(nombre).toHaveAccessibleDescription(/Escribe tu nombre/);
    // El enlace del resumen lleva el foco al campo.
    await resumen.getByRole('link', { name: 'Escribe tu nombre.' }).click();
    await expect(nombre).toBeFocused();
    const axe = await new AxeBuilder({ page }).include('#formulario').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect(axe.violations.map((v) => v.id)).toEqual([]);
  });

  async function llenar(page: import('@playwright/test').Page) {
    await page.getByLabel('Tu nombre', { exact: true }).fill('Ana Pérez');
    await page.getByLabel('Celular o WhatsApp').fill('321 000 0000');
    await page.getByLabel('Edad de quien va a entrenar').fill('9');
    await page.getByRole('radio', { name: 'Taekwondo' }).check();
    await page.getByRole('checkbox', { name: /Autorizo/ }).check();
  }

  test('envío correcto: confirmación cálida, con foco y con los pasos que siguen', async ({ page }) => {
    let recibido: Record<string, unknown> | undefined;
    await page.route('**/api/clase-de-prueba', async (ruta) => {
      recibido = ruta.request().postDataJSON();
      await ruta.fulfill({ json: { ok: true } });
    });
    await llenar(page);
    await page.getByRole('button', { name: 'Pedir mi clase de prueba' }).click();
    const titulo = page.getByRole('heading', { name: 'Recibimos tu solicitud' });
    await expect(titulo).toBeFocused();
    await expect(page.locator('[data-estado]')).toContainText('321 000 0000');
    await expect(page.locator('form.formulario__form')).toBeHidden();
    expect(recibido?.['autoriza']).toBe(true);
    expect(Number(recibido?.['t'])).toBeGreaterThan(0);
  });

  test('si el envío falla, ofrece WhatsApp con el mensaje escrito y conserva los datos', async ({ page }) => {
    await page.route('**/api/clase-de-prueba', (ruta) => ruta.fulfill({ status: 503, json: { ok: false, error: 'sin-configurar' } }));
    await llenar(page);
    await page.getByRole('button', { name: 'Pedir mi clase de prueba' }).click();
    await expect(page.getByRole('heading', { name: 'No pudimos enviar tu solicitud' })).toBeFocused();
    const wa = page.getByRole('link', { name: 'Enviar por WhatsApp' });
    expect(decodeURIComponent((await wa.getAttribute('href')) ?? '')).toContain('Me interesa: Taekwondo');
    await expect(page.getByLabel('Tu nombre', { exact: true })).toHaveValue('Ana Pérez');
  });
});

test('sin JavaScript: el formulario envía al endpoint con validación nativa', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('http://localhost:4321/clase-de-prueba/');
  const form = page.locator('form.formulario__form');
  await expect(form).toHaveAttribute('action', '/api/clase-de-prueba');
  await expect(form).toHaveAttribute('method', 'post');
  await expect(form).not.toHaveAttribute('novalidate', /.*/);
  await expect(page.getByRole('checkbox', { name: /Autorizo/ })).toHaveAttribute('required', '');
  await ctx.close();
});

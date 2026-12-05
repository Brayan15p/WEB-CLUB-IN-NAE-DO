import { test, expect } from '@playwright/test';
import { origenPublico } from '../src/lib/origen';
import { formularioActivo } from '../src/lib/formulario';

/** Comportamiento según dónde se despliega (local/CI, vista previa, producción en Vercel). */

/** Tarjeta al compartir: dominio de producción real antes y después de conectar innaedo.com (src/lib/origen.ts). */
test.describe('origen público para compartir', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'escritorio', 'Lógica pura: basta con un proyecto.'));
  const site = 'https://innaedo.com';

  test('local y CI: usa site', () => {
    expect(origenPublico(site, {}).origin).toBe('https://innaedo.com');
  });
  test('producción en Vercel antes del lanzamiento: usa el dominio de Vercel', () => {
    const env = { VERCEL_ENV: 'production', VERCEL_PROJECT_PRODUCTION_URL: 'in-nae-do.vercel.app' };
    expect(origenPublico(site, env).origin).toBe('https://in-nae-do.vercel.app');
  });
  test('producción con innaedo.com conectado: coincide con site', () => {
    const env = { VERCEL_ENV: 'production', VERCEL_PROJECT_PRODUCTION_URL: 'innaedo.com' };
    expect(origenPublico(site, env).origin).toBe('https://innaedo.com');
  });
  test('vista previa (protegida): no cambia la tarjeta', () => {
    const env = { VERCEL_ENV: 'preview', VERCEL_PROJECT_PRODUCTION_URL: 'in-nae-do.vercel.app' };
    expect(origenPublico(site, env).origin).toBe('https://innaedo.com');
  });
  test('un valor raro en la variable no se usa', () => {
    const env = { VERCEL_ENV: 'production', VERCEL_PROJECT_PRODUCTION_URL: 'evil.com/x?y' };
    expect(origenPublico(site, env).origin).toBe('https://innaedo.com');
  });
});


/** El formulario solo se muestra donde puede enviar (src/lib/formulario.ts). */
test.describe('formulario de clase de prueba: solo si puede enviar', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'escritorio', 'Lógica pura: basta con un proyecto.'));
  test('local y CI: se muestra', () => expect(formularioActivo({})).toBe(true));
  test('Vercel sin correo configurado: no se muestra', () =>
    expect(formularioActivo({ VERCEL_ENV: 'production' })).toBe(false));
  test('Vercel con solo una de las dos variables: no se muestra', () =>
    expect(formularioActivo({ VERCEL_ENV: 'production', RESEND_API_KEY: 'x' })).toBe(false));
  test('Vercel con el correo configurado: se muestra', () =>
    expect(formularioActivo({ VERCEL_ENV: 'production', RESEND_API_KEY: 'x', CONSULTAS_DESDE: 'club@ejemplo.org' })).toBe(true));
});

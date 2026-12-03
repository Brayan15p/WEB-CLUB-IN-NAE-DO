import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { decisiones, fuentes, lazo, archivo } from '../src/data/historia';
import { pendientes, esPublicable, verificarPublicable, historiaPublicada } from '../src/lib/historia';

/**
 * Puerta de publicación de /historia/ (fase 3). Son pruebas de lógica pura: no abren el navegador y corren
 * también sin PROTOTIPOS, porque cuidan el build de producción. Se prueban estados de ejemplo, nunca se
 * tocan los datos reales.
 */
test.beforeEach(({}, info) => test.skip(info.project.name !== 'escritorio', 'Lógica pura: basta un proyecto'));

type Estado = Parameters<typeof pendientes>[0] & object;

const real = (): Estado => structuredClone({ decisiones, fuentes, lazo, archivo });

/** Estado con todo lo bloqueante resuelto y la página aprobada y firmada. */
const resuelto = (): Estado => {
  const e = real();
  e.decisiones = {
    aprobadaPorClub: '2000-01-01',
    revisadoPor: 'Maestro de ejemplo',
    fraseAprobada: true,
    linajeChangMooKwan: 'si',
    trigramasConfirmados: true,
  };
  e.lazo = e.lazo.map((h) => ({ ...h, porConfirmar: false }));
  e.fuentes = e.fuentes.map((f) => ({ ...f, verif: f.verif === 'NV' ? 'V' : f.verif }));
  return e;
};

test('publicación: hoy la página no es pública (falta la aprobación del club y la firma)', () => {
  expect(historiaPublicada).toBe(Boolean(decisiones.aprobadaPorClub && decisiones.revisadoPor));
  const ids = pendientes().map((p) => p.id);
  if (!decisiones.aprobadaPorClub) expect(ids).toContain('aprobacion');
  if (!decisiones.revisadoPor) expect(ids).toContain('revision');
});

test('publicación: sin aprobación el build nunca falla, aunque haya pendientes', () => {
  const e = real();
  e.decisiones = { ...e.decisiones, aprobadaPorClub: null, revisadoPor: null };
  expect(esPublicable(e)).toBe(false);
  expect(() => verificarPublicable(e)).not.toThrow();
});

test('publicación: la aprobación sola no basta, falta la firma del maestro (y al revés)', () => {
  const sinFirma = resuelto();
  sinFirma.decisiones.revisadoPor = null;
  expect(esPublicable(sinFirma)).toBe(false);
  const sinAprobacion = resuelto();
  sinAprobacion.decisiones.aprobadaPorClub = null;
  expect(esPublicable(sinAprobacion)).toBe(false);
});

test('publicación: aprobada con algo bloqueante, el build falla y dice qué falta', () => {
  const e = resuelto();
  e.decisiones.fraseAprobada = false;
  e.lazo = [{ anio: '1900', texto: 'Hito de ejemplo', fuente: 'wt', porConfirmar: true }];
  e.fuentes = [...e.fuentes, { ...e.fuentes[0]!, id: 'ejemplo', titulo: 'Fuente de ejemplo', verif: 'NV' }];
  expect(() => verificarPublicable(e)).toThrow(/no se puede publicar todavía/);
  let mensaje = '';
  try {
    verificarPublicable(e);
  } catch (err) {
    mensaje = (err as Error).message;
  }
  expect(mensaje).toContain('La perseverancia es un camino');
  expect(mensaje).toContain('hito de 1900');
  expect(mensaje).toContain('Fuente de ejemplo');
  expect(mensaje.split('\n- ')).toHaveLength(4); // encabezado + tres bloqueos
});

test('publicación: todo resuelto, se publica; lo que no bloquea queda como alternativa', () => {
  const e = resuelto();
  expect(esPublicable(e)).toBe(true);
  expect(() => verificarPublicable(e)).not.toThrow();
  const quedan = pendientes(e);
  expect(quedan.every((p) => !p.bloquea)).toBe(true);
  // La imagen sin licencia no bloquea: se ve la ficha tipográfica. El eslabón espera la entrevista.
  expect(quedan.map((p) => p.id)).toEqual(expect.arrayContaining(['eslabon']));
});

test('publicación: decir que no al linaje lo quita sin bloquear; "pendiente" sí bloquea', () => {
  const no = resuelto();
  no.decisiones.linajeChangMooKwan = 'no';
  expect(pendientes(no).some((p) => p.id === 'linaje')).toBe(false);
  const pendienteLinaje = resuelto();
  pendienteLinaje.decisiones.linajeChangMooKwan = 'pendiente';
  expect(pendientes(pendienteLinaje).find((p) => p.id === 'linaje')?.bloquea).toBe(true);
});

test('publicación: cada pendiente tiene un id único', () => {
  const ids = pendientes().map((p) => p.id);
  expect(new Set(ids).size).toBe(ids.length);
});

test('publicación: publicada, /historia/ entra a los presupuestos de Lighthouse con SEO', () => {
  const urls: string[] = JSON.parse(readFileSync('lighthouserc.json', 'utf8')).ci.collect.url;
  // En revisión se mide aparte (lighthouserc.historia.json, sin SEO por el noindex).
  expect(urls.includes('http://localhost/historia/')).toBe(historiaPublicada);
});

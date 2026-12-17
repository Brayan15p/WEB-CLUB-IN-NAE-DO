import { club } from '../data/club';

/**
 * Cifras del club calculadas desde los datos verificados (src/data/club.ts), nunca escritas a mano.
 * Las usan la franja de prueba de la portada y el menú "El club" del encabezado.
 * Principio: evidencia antes que adjetivo (PSYCHOLOGY §4, BRAND §6).
 */
export const maxDan = Math.max(
  ...club.maestros.flatMap((m) => m.valor.grados.map((g) => Number.parseInt(g, 10)).filter(Number.isFinite)),
);
export const anioPersoneria = club.credenciales
  .find((c) => c.valor.titulo.includes('Personería'))
  ?.valor.fecha.slice(0, 4);
export const disciplinasRD = club.credenciales.filter((c) => c.valor.titulo.includes('Reconocimiento deportivo')).length;
export const afiliaciones = club.afiliaciones.valor.length;

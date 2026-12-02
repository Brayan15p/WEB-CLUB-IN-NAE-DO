/**
 * Fotografías del club (entregadas por el club el 2026-12-02, sin metadatos EXIF).
 *
 * PROTECCIÓN DE MENORES (CLAUDE.md #2; Ley 1581/2012 art. 7; Decreto 1377/2013 art. 12; Ley 1098/2006):
 * una foto con menores identificables SOLO se publica si el club confirmó que tiene la autorización
 * de los acudientes. Mientras `CONSENTIMIENTO_MENORES` sea false, esas fotos no se renderizan en la web.
 * Nunca se asocian nombres a las fotos de menores.
 */
import type { ImageMetadata } from 'astro';
import dojangGrupoBanderas from '../assets/fotos/dojang-grupo-banderas.jpg';
import cinturonesNegros from '../assets/fotos/cinturones-negros.jpg';
import filaCinturones from '../assets/fotos/fila-cinturones-amarillos.jpg';
import ninosDojang from '../assets/fotos/ninos-dojang.jpg';
import certificados from '../assets/fotos/certificados-de-grado.jpg';
import ceremonia from '../assets/fotos/ceremonia-de-grado.jpg';
import grupoKms from '../assets/fotos/grupo-kms.jpg';
import seminario from '../assets/fotos/seminario.jpg';
import gala from '../assets/fotos/gala.jpg';
import grupoDojang from '../assets/fotos/grupo-dojang.jpg';
import grupoComunidad from '../assets/fotos/grupo-familias.jpg';
import combate from '../assets/fotos/combate-entrenamiento.jpg';

/**
 * Autorización de los acudientes de los menores que aparecen en estas fotos: CONFIRMADA por la
 * dirección del club el 2026-12-02. El club conserva la prueba de cada autorización (Decreto 1377/2013,
 * art. 8). Si una familia revoca su autorización, retirar la foto afectada (no basta con apagar esto).
 * Para fotos nuevas: confirmar la autorización antes de agregarlas al registro.
 */
export const CONSENTIMIENTO_MENORES = true;

const REVISION_LOCAL = typeof process !== 'undefined' && process.env['FOTOS_REVISION'] === '1';

export type Foto = {
  src: ImageMetadata;
  alt: string;
  pie: string;
  /** Aparecen menores identificables. Ante la duda: true. */
  menores: boolean;
};

export const fotos = {
  dojangGrupoBanderas: {
    src: dojangGrupoBanderas,
    alt: 'Grupo de practicantes de IN NAE DO con dobok, de pie y sentados sobre el tatami, con las banderas de Colombia y Corea, el estandarte de Kukkiwon y el del club al fondo',
    pie: 'El dojang, con las banderas que nos acompañan.',
    menores: true,
  },
  cinturonesNegros: {
    src: cinturonesNegros,
    alt: 'Practicantes adultos de cinturón negro y cinturón amarillo en fila sobre el tatami, junto a una maestra con dobok negro',
    pie: 'Cinturones negros y nuevos comienzos, en la misma fila.',
    menores: false, // Apariencia adulta; TODO(club): confirmar.
  },
  filaCinturones: {
    src: filaCinturones,
    alt: 'Fila de alumnos con dobok y cinturón amarillo en el dojang, con piso rojo y azul',
    pie: 'Primer examen superado: cinturón amarillo.',
    menores: true,
  },
  ninosDojang: {
    src: ninosDojang,
    alt: 'Niños con dobok y cinturones de color sonriendo en el dojang junto a sus instructores',
    pie: 'Desde pequeños, el saludo y la constancia.',
    menores: true,
  },
  certificados: {
    src: certificados,
    alt: 'Alumnos sentados sobre el tatami mostrando sus certificados de grado, con los maestros de pie detrás',
    pie: 'Cada certificado es una prueba de perseverancia.',
    menores: true,
  },
  ceremonia: {
    src: ceremonia,
    alt: 'Dos maestros de cinturón negro arrodillados junto a un alumno que sostiene su certificado de grado',
    pie: 'Ceremonia de grado.',
    menores: true,
  },
  grupoKms: {
    src: grupoKms,
    alt: 'Grupo de alumnos de distintas edades con dobok y cinturones de colores frente al estandarte de Kukkiwon',
    pie: 'Todas las edades, un mismo camino.',
    menores: true,
  },
  seminario: {
    src: seminario,
    alt: 'Gran grupo de practicantes sentados en el tatami durante un seminario, con maestros de pie',
    pie: 'Seminario abierto.',
    menores: true,
  },
  gala: {
    src: gala,
    alt: 'Miembros del club vestidos de traje formal junto a una invitada con traje tradicional coreano',
    pie: 'Más allá del tatami.',
    menores: true,
  },
  grupoDojang: {
    src: grupoDojang,
    alt: 'Grupo de alumnos con dobok y cinturones de varios colores en el dojang',
    pie: 'El grupo.',
    menores: true,
  },
  grupoComunidad: {
    src: grupoComunidad,
    alt: 'Maestros con dobok junto a un grupo de adultos y jóvenes en ropa deportiva dentro del dojang',
    pie: 'La comunidad del club.',
    menores: true,
  },
  combate: {
    src: combate,
    alt: 'Instructor con peto de combate en primer plano; al fondo, alumnos practicando combate con protecciones',
    pie: 'Entrenamiento de combate (kyorugi).',
    menores: true,
  },
} satisfies Record<string, Foto>;

/** ¿Se puede mostrar esta foto en la web? */
export function publicable(f: Foto): boolean {
  return !f.menores || CONSENTIMIENTO_MENORES || REVISION_LOCAL;
}

/** Primera foto publicable de la lista (para elegir con respaldo). */
export function primeraPublicable(...lista: Foto[]): Foto | undefined {
  return lista.find(publicable);
}

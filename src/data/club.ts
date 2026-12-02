/**
 * Datos institucionales del Club IN NAE DO.
 *
 * REGLA (CLAUDE.md #1): ningún dato sin `fuente`. `verificado: true` solo cuando
 * el club entregó el documento de respaldo. Lo que falta se marca `TODO(club)`.
 * Fuente principal actual: https://innaedo.com (consultada 2026-12-02).
 */

export type Fuente = {
  /** URL o descripción del documento de respaldo. */
  ref: string;
  /** Fecha de consulta (ISO). */
  consultado: string;
};

export type Dato<T> = {
  valor: T;
  fuente: Fuente;
  /** true solo con documento de respaldo entregado por el club. */
  verificado: boolean;
};

const WEB_ACTUAL = (path = ''): Fuente => ({
  ref: `https://innaedo.com/${path}`,
  consultado: '2026-12-02',
});

/** Información confirmada directamente por la dirección del club. */
const CLUB_DIRECTO = (detalle: string): Fuente => ({
  ref: `Confirmado por la dirección del club: ${detalle}`,
  consultado: '2026-12-02',
});

export const club = {
  nombre: 'IN NAE DO',
  nombreLegal: 'Club IN NAE DO', // TODO(club): razón social exacta según personería jurídica
  nombreCoreano: '인내도',
  firma: 'Camino de la perseverancia',
  descriptor: 'Club de Taekwondo y Hapkido',
  ciudad: 'Bogotá',
  pais: 'CO',
  url: 'https://innaedo.com',

  significado: {
    partes: [
      { ko: '인내', romanizacion: 'in-nae', es: 'paciencia, perseverancia' },
      { ko: '도', romanizacion: 'do', es: 'camino' },
    ],
    fuente: {
      ref: 'Wiktionary 인내; Wikipedia "Dō (martial arts)"; lema del club en innaedo.com',
      consultado: '2026-12-02',
    },
  },

  nit: {
    valor: '901 139 054-4',
    fuente: WEB_ACTUAL(),
    verificado: false,
  } satisfies Dato<string>,

  credenciales: [
    {
      valor: {
        titulo: 'Personería jurídica',
        detalle: 'Resolución n.º 585 del 28 de noviembre de 2017',
        entidad: 'Secretaría de Cultura, Recreación y Deporte de Bogotá',
      },
      fuente: WEB_ACTUAL(),
      verificado: false,
    },
    {
      valor: {
        titulo: 'Reconocimiento deportivo · Taekwondo',
        detalle: 'Resolución n.º 646 del 21 de junio de 2022',
        entidad: 'IDRD',
      },
      fuente: WEB_ACTUAL(),
      verificado: false,
    },
    {
      valor: {
        titulo: 'Reconocimiento deportivo · Hapkido',
        detalle: 'Resolución n.º 642 del 29 de octubre de 2019',
        entidad: 'IDRD',
      },
      // Nota: no inferir que Hapkido tiene el mismo estado registral que Taekwondo; pedir documento vigente.
      fuente: WEB_ACTUAL(),
      verificado: false,
    },
  ] satisfies Dato<{ titulo: string; detalle: string; entidad: string }>[],

  afiliaciones: {
    valor: [
      'Kukkiwon',
      'Liga de Taekwondo de Bogotá',
      'Global Traditional Taekwondo Federation (GTTF)',
      'Cheong Kyum Hapkido (CKWF)',
      'Global Hapkido Association',
      'World Taekwondo Chang Moo Kwan',
    ],
    fuente: WEB_ACTUAL('membresias-o-afiliaciones/'),
    verificado: false, // TODO(club): confirmar vigencia de cada afiliación
  } satisfies Dato<string[]>,

  maestros: [
    {
      valor: {
        nombre: 'Elkin Eduardo Puerto Ramos',
        titulo: 'Sabom Nim',
        grados: ['6.º Dan Kukkiwon', '6.º Dan Federación Colombiana de Taekwondo', '6.º Dan GTTF'],
        rol: 'International Instructor Master · Examinador Poom/Dan',
      },
      fuente: CLUB_DIRECTO('aval de publicación de los maestros (datos de innaedo.com/equipo-humano/)'),
      verificado: true,
    },
    {
      valor: {
        nombre: 'J. Dennison Montiel Díaz',
        titulo: 'Sabom Nim',
        grados: ['7.º Dan Federación Colombiana de Taekwondo', '7.º Dan GTTF', '4.º Dan Kukkiwon', '2.º Dan Hapkido (GHA)'],
        rol: 'Maestro de Taekwondo y Hapkido',
      },
      fuente: CLUB_DIRECTO('aval de publicación de los maestros (datos de innaedo.com/equipo-humano/)'),
      verificado: true,
    },
    {
      valor: {
        nombre: 'José Mauricio Rodríguez',
        titulo: 'Sensei',
        grados: ['3.º Dan Aikidō'],
        rol: 'Creador de Estructura Vital',
      },
      fuente: CLUB_DIRECTO('aval de publicación de los maestros (datos de innaedo.com/equipo-humano/)'),
      verificado: true,
    },
    {
      valor: {
        nombre: 'Dylan Keith Montiel Parra',
        titulo: 'Instructor asistente',
        grados: ['3.º Dan Kukkiwon', '3.º Dan Federación Colombiana de Taekwondo'],
        rol: 'Asistente de instrucción',
      },
      fuente: CLUB_DIRECTO('aval de publicación de los maestros (datos de innaedo.com/equipo-humano/)'),
      verificado: true,
    },
  ] satisfies Dato<{ nombre: string; titulo: string; grados: string[]; rol: string }>[],

  contacto: {
    email: 'Clubinnaedo@gmail.com',
    instagram: 'https://www.instagram.com/club_tkd_innaedo/',
    facebook: 'https://www.facebook.com/clubinnaedo/',
    /** Teléfono confirmado por el club (2026-12-02). */
    telefono: '+57 321 319 7029',
    telefonoE164: '+573213197029',
    /** TODO(club): confirmar que este número recibe WhatsApp. */
    whatsapp: '573213197029' as string | null,
    direccion: 'Transversal 82B # 83A-47' as string | null,
    codigoPostal: '111021',
    /** TODO(club): confirmar localidad. Código postal 1110xx y listado IDRD apuntan a Engativá. */
    localidad: 'Engativá' as string | null,
    /** Coordenadas del listado de mapas (Bing) del club. */
    geo: { lat: 4.705209, lng: -74.097038 },
    fuente: CLUB_DIRECTO('dirección y teléfono'),
  },
} as const;

/** Enlace a WhatsApp con mensaje contextual; cae a email si aún no hay número. */
export function enlaceContacto(mensaje: string): { href: string; canal: 'whatsapp' | 'email' } {
  const numero = club.contacto.whatsapp;
  if (numero) {
    return { href: `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`, canal: 'whatsapp' };
  }
  return {
    href: `mailto:${club.contacto.email}?subject=${encodeURIComponent('Clase de prueba')}&body=${encodeURIComponent(mensaje)}`,
    canal: 'email',
  };
}

/** Enlace a mapas con las coordenadas de la sede. */
export const enlaceMapa = `https://www.google.com/maps/search/?api=1&query=${club.contacto.geo.lat},${club.contacto.geo.lng}`;

/** Dirección en una línea, para textos y metadatos. */
export const direccionCompleta = [
  club.contacto.direccion,
  club.contacto.localidad,
  `${club.ciudad}, Colombia`,
]
  .filter(Boolean)
  .join(' · ');

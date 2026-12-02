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
        fecha: '2017-11-28',
        detalle: 'Resolución n.º 585 del 28 de noviembre de 2017',
        entidad: 'Secretaría de Cultura, Recreación y Deporte de Bogotá',
      },
      fuente: WEB_ACTUAL(),
      verificado: false,
    },
    {
      valor: {
        titulo: 'Reconocimiento deportivo · Taekwondo',
        fecha: '2022-06-21',
        detalle: 'Resolución n.º 646 del 21 de junio de 2022',
        entidad: 'IDRD',
      },
      fuente: WEB_ACTUAL(),
      verificado: false,
    },
    {
      valor: {
        titulo: 'Reconocimiento deportivo · Hapkido',
        fecha: '2019-10-29',
        detalle: 'Resolución n.º 642 del 29 de octubre de 2019',
        entidad: 'IDRD',
      },
      // Nota: no inferir que Hapkido tiene el mismo estado registral que Taekwondo; pedir documento vigente.
      fuente: WEB_ACTUAL(),
      verificado: false,
    },
  ] satisfies Dato<{ titulo: string; fecha: string; detalle: string; entidad: string }>[],

  afiliaciones: {
    valor: [
      'Kukkiwon — World Taekwondo Headquarters',
      'KMS — Kukkiwon Membership System',
      'KMS América Latina',
      'Liga de Taekwondo de Bogotá D.C.',
      'TMSC — Taekwondo Masters Society Colombia',
      'GTTF — Global Traditional Taekwondo Federation',
      'World Taekwondo Chang Moo Kwan',
      'Chang Moo Kwan Colombia',
      'WCTU — World Combative Taekwondo Union',
      'CKWF — Cheong Kyum Hapkido World Federation',
      'International Culture Athlete Promotion Association',
      'Police Martial Arts Training Institute',
      'DOmunidad Marcial Iberoamericana',
    ],
    fuente: WEB_ACTUAL(),
    verificado: false, // TODO(club): confirmar vigencia de cada afiliación
  } satisfies Dato<string[]>,

  /** Filosofía, en palabras del club (portada de innaedo.com). */
  filosofia: {
    valor:
      'Nuestro Dojang y Club IN NAE DO, «Camino de la perseverancia», se caracteriza por estar enfocado en contribuir a la formación integral con la práctica de las artes marciales, con un estudio filosófico e histórico del Taekwondo y el Hapkido a través de su pensum académico de formación física y mental de su programa pedagógico denominado Estructura Vital.',
    fuente: WEB_ACTUAL(),
    verificado: true,
  } satisfies Dato<string>,

  /**
   * Maestros. Datos de innaedo.com/equipo-humano/ con aval de publicación de los maestros (2026-12-02).
   * `pendientes`: datos publicados en la web actual que NO se muestran hasta tener respaldo documental
   * (títulos académicos y médicos: afirmaciones de salud/YMYL, CLAUDE.md #1 y #3).
   */
  maestros: [
    {
      valor: {
        slug: 'elkin-eduardo-puerto-ramos',
        nombre: 'Elkin Eduardo Puerto Ramos',
        titulo: 'Sabom Nim',
        tituloKo: '사범님',
        tituloEs: 'maestro',
        disciplinas: ['Taekwondo'],
        grados: ['6.º Dan Kukkiwon', '6.º Dan Federación Colombiana de Taekwondo', '6.º Dan GTTF'],
        rol: 'Maestro de Taekwondo',
        formacion: [
          'International Instructor Master 3.ª clase — Kukkiwon (World Taekwondo Academy)',
          'International Poom/Dan Examiner 3.ª clase — Kukkiwon (World Taekwondo Academy)',
          'Foreign Global Master Training — Taekwondowon, Muju, Corea del Sur',
          'Miembro KMS (Kukkiwon Membership System)',
          'Afiliado a USA Taekwondo',
        ],
        pendientes: [] as string[],
      },
      fuente: CLUB_DIRECTO('aval de publicación de los maestros (datos de innaedo.com/equipo-humano/)'),
      verificado: true,
    },
    {
      valor: {
        slug: 'j-dennison-montiel-diaz',
        nombre: 'J. Dennison Montiel Díaz',
        titulo: 'Sabom Nim',
        tituloKo: '사범님',
        tituloEs: 'maestro',
        disciplinas: ['Taekwondo', 'Hapkido'],
        grados: [
          '7.º Dan Federación Colombiana de Taekwondo',
          '7.º Dan GTTF',
          '5.º Dan World Taekwondo Chang Moo Kwan',
          '4.º Dan Kukkiwon',
          '2.º Dan Hapkido — Global Hapkido Association',
        ],
        rol: 'Maestro de Taekwondo y Hapkido',
        formacion: [
          'International Instructor Master 3.ª clase — Kukkiwon (World Taekwondo Academy)',
          'International Poom/Dan Examiner 3.ª clase — Kukkiwon (World Taekwondo Academy)',
          'Maestro avalado y oficial del Special Purpose Committee — GTTF',
          '7.º Dan — Concilio de Maestros de las Artes Marciales de España e Iberoamérica',
          'Referee internacional — Global Hapkido Association',
          '2.º Dan Hapkido — Black Belt International Association',
        ],
        pendientes: [] as string[],
      },
      fuente: CLUB_DIRECTO('aval de publicación de los maestros (datos de innaedo.com/equipo-humano/)'),
      verificado: true,
    },
    {
      valor: {
        slug: 'jose-mauricio-rodriguez',
        nombre: 'José Mauricio Rodríguez',
        titulo: 'Sensei',
        tituloKo: '',
        tituloEs: 'maestro (en japonés)',
        disciplinas: ['Aikidō', 'Iaidō', 'Estructura Vital'],
        grados: ['3.º Dan Aikidō — Iwama Ryu Shuren-kay', '2.º Dan Iaidō', '1.º Dan Taekwondo — Federación Colombiana de Taekwondo'],
        rol: 'Creador de Estructura Vital',
        formacion: ['Creador del sistema educativo Estructura Vital'],
        // TODO(club): respaldo documental (diplomas, tarjeta profesional) antes de publicar títulos académicos y de salud.
        pendientes: [
          'Psicólogo — Universidad Nacional',
          'Doctorados y títulos en medicina y psicología transpersonal publicados en innaedo.com',
        ] as string[],
      },
      fuente: CLUB_DIRECTO('aval de publicación de los maestros (datos de innaedo.com/equipo-humano/)'),
      verificado: true,
    },
    {
      valor: {
        slug: 'dylan-keith-montiel-parra',
        nombre: 'Dylan Keith Montiel Parra',
        titulo: 'Busabeom Nim',
        tituloKo: '부사범님',
        tituloEs: 'asistente de maestro',
        disciplinas: ['Taekwondo'],
        grados: [
          '3.º Dan Kukkiwon',
          '3.º Dan Federación Colombiana de Taekwondo',
          '3.º Dan World Taekwondo Chang Moo Kwan',
          '4.º Dan Club IN NAE DO',
        ],
        rol: 'Asistente de maestro',
        formacion: [] as string[],
        pendientes: [] as string[],
      },
      fuente: CLUB_DIRECTO('aval de publicación de los maestros (datos de innaedo.com/equipo-humano/)'),
      verificado: true,
    },
  ] satisfies Dato<{
    slug: string;
    nombre: string;
    titulo: string;
    tituloKo: string;
    tituloEs: string;
    disciplinas: string[];
    grados: string[];
    rol: string;
    formacion: string[];
    pendientes: string[];
  }>[],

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

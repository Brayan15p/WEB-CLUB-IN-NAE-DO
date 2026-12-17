/**
 * Datos de la página de historia (prototipo, dirección C "Gil").
 * Todo sale de docs/research/KOREAN_MARTIAL_HERITAGE.md: cada fuente con su nivel de verificación
 * y cada hecho con su certeza. Si un dato no está aquí con fuente, no va en la página (CLAUDE.md #1).
 */

/**
 * Lo que decide el club antes de publicar (fase 3; lista completa en docs/design/HISTORIA_REVISION_CLUB.md).
 * La página se publica en producción solo con `aprobadaPorClub` y `revisadoPor`. Si al publicar queda algo
 * pendiente que bloquea, el build falla con la lista (src/lib/historia.ts). Nada de esto se adivina: cada
 * valor lo escribe quien tenga la respuesta del club.
 */
export const decisiones: {
  /** Fecha (AAAA-MM-DD) en que el club aprobó publicar la página, según el acta o el mensaje que lo diga. */
  aprobadaPorClub: string | null;
  /** Nombre del maestro que revisó la historia (HERITAGE, cabecera). Se muestra al final de la página. */
  revisadoPor: string | null;
  /** ¿El club aprueba la frase "La perseverancia es un camino." (BRAND_STRATEGY §3)? */
  fraseAprobada: boolean;
  /** ¿Se cuenta el linaje YMCA Kwon Bop Bu → Chang Moo Kwan (HERITAGE §6.1)? 'no' quita ese recuadro. */
  linajeChangMooKwan: 'pendiente' | 'si' | 'no';
  /** ¿Un maestro confirmó los significados de los trigramas que se enseñan en el club (HERITAGE §2.4)? */
  trigramasConfirmados: boolean;
} = {
  aprobadaPorClub: null, // TODO(club)
  revisadoPor: null, // TODO(club): nombre del maestro que revisa
  fraseAprobada: false, // TODO(club)
  linajeChangMooKwan: 'pendiente', // TODO(club)
  trigramasConfirmados: false, // TODO(club)
};

/**
 * Obras de archivo (EDITORIAL_VISUAL_ASSETS §2). Sin licencia leída y archivada (`verificado: true`) y sin
 * imagen en el repositorio, la página muestra una ficha tipográfica en su lugar. Nunca se colorea, se
 * "restaura" con IA ni se anima una obra.
 */
export type ObraArchivo = {
  id: string;
  titulo: string;
  tituloKo?: string;
  /** Traducción de `tituloKo` (CLAUDE.md: coreano siempre traducido). */
  tituloKoEs?: string;
  autor: string;
  fecha: string;
  institucion: string;
  licencia: 'dominio-publico' | 'KOGL-1' | 'permiso-escrito' | null;
  /** Página del objeto en la institución, no la imagen suelta. */
  urlFuente: string | null;
  /** Texto de crédito exacto que pide la institución. */
  credito: string | null;
  /** Fuente de la historia que documenta la obra (lista `fuentes`). */
  fuente: string;
  verificado: boolean;
  /** Reproducción en src/assets/archivo/, solo cuando la licencia está verificada. */
  imagen?: ImageMetadata;
  /** Texto alternativo de la reproducción: qué se ve, no qué significa. */
  alt?: string;
};

export const archivo: ObraArchivo[] = [
  {
    id: 'ssireum',
    titulo: 'Ssireum',
    tituloKo: '씨름',
    tituloKoEs: 'lucha coreana',
    autor: 'Kim Hong-do',
    fecha: 'finales del s. XVIII',
    institucion: 'Museo Nacional de Corea',
    licencia: null, // TODO(club): verificar KOGL tipo 1 en el e-Museum (ASSETS §2)
    urlFuente: null,
    credito: null,
    fuente: 'danwon',
    verificado: false,
  },
];

export type FuenteHistoria = {
  id: string;
  titulo: string;
  url: string;
  /** V = página leída; S = extracto o metadatos; NV = no verificada (SOURCES.md). */
  verif: 'V' | 'S' | 'NV';
};

/** Fuentes en el orden en que se citan por primera vez (así queda su número de nota). */
export const fuentes: FuenteHistoria[] = [
  { id: 'taegeuk', titulo: 'Las formas Taegeuk y los ocho trigramas', url: 'https://en.wikipedia.org/wiki/Taegeuk_Il_Jang', verif: 'S' },
  { id: 'danwon', titulo: 'Álbum de pintura de género de Kim Hong-do (Danwon pungsokdo cheop), Tesoro Nacional 527, Museo Nacional de Corea', url: 'https://en.wikipedia.org/wiki/Danwon_pungsokdo_cheop', verif: 'S' },
  { id: 'gwonbeop', titulo: 'Gwonbeop: el combate sin armas del Muyedobotongji y su origen en el tratado de Qi Jiguang', url: 'https://www.wikipedia.org/wiki/Gwonbeop', verif: 'S' },
  { id: 'baek', titulo: 'Baek Dong-su (1743–1816), compilador del Muyedobotongji', url: 'https://en.wikipedia.com/wiki/Baek_Dong-soo', verif: 'S' },
  { id: 'daekwaedo', titulo: 'Enciclopedia de la Cultura Coreana: Daekwaedo (1846), ssireum y taekkyeon', url: 'https://encykorea.aks.ac.kr/Article/E0014857', verif: 'S' },
  { id: 'taekkyon', titulo: 'Taekkyeon: Song Deok-gi y Shin Han-seung', url: 'https://en.wikipedia.org/wiki/Taekkyon', verif: 'S' },
  { id: 'unesco-taekkyeon', titulo: 'UNESCO: el taekkyeon en la Lista Representativa del Patrimonio Cultural Inmaterial (2011)', url: 'https://ich.unesco.org/en/RL/taekkyeon-a-traditional-korean-martial-art-00452', verif: 'S' },
  { id: 'capener', titulo: 'Korea Journal 56(1): el taekkyeon y la tradición inventada del Taekwondo', url: 'https://accesson.kr/kj/assets/pdf/8394/journal-56-1-61.pdf', verif: 'S' },
  { id: 'natural-earth', titulo: 'Natural Earth: datos cartográficos de dominio público (mapa de esta página)', url: 'https://www.naturalearthdata.com/about/terms-of-use/', verif: 'V' },
  { id: 'goguryeo', titulo: 'Tumbas de Goguryeo (Patrimonio Mundial, 2004)', url: 'https://www.worldhistory.org/article/966', verif: 'S' },
  { id: 'kukkiwon-1972', titulo: 'Archivo Nacional de Corea: inauguración del Taekwondo Central Dojang (Kukkiwon), 30 de noviembre de 1972', url: 'https://theme.archives.go.kr/next/chronology/searchArchive.do?page=389', verif: 'S' },
  { id: 'hwaseong', titulo: 'UNESCO: fortaleza de Hwaseong, construida por el rey Jeongjo (1794–1796)', url: 'https://whc.unesco.org/en/list/817', verif: 'S' },
  { id: 'seo-bok-seob', titulo: 'Seo Bok-seob y el inicio del Hapkido en Daegu (1948)', url: 'https://en.wikipedia.org/wiki/Seo_Bok-seob', verif: 'S' },
  { id: 'chung-do-kwan', titulo: 'Chung Do Kwan (1944) y Lee Won-kuk', url: 'https://en.wikipedia.org/wiki/Chung_Do_Kwan', verif: 'S' },
  { id: 'moenig-2014', titulo: 'Moenig, Cho y Kwak (2014), Korea Journal 54(2): las raíces del Taekwondo en el karate', url: 'https://accesson.kr/kj/assets/pdf/8355/journal-54-2-150.pdf', verif: 'S' },
  { id: 'chang-moo-kwan', titulo: 'Chang Moo Kwan: Yoon Byung-in, la YMCA Kwon Bop Bu y Lee Nam-suk', url: 'https://en.wikipedia.org/wiki/Chang_Moo_Kwan', verif: 'S' },
  { id: 'britannica', titulo: 'Encyclopaedia Britannica: tae kwon do', url: 'https://www.britannica.com/sports/tae-kwon-do', verif: 'S' },
  { id: 'son-duk-sung', titulo: 'Son Duk-sung y la disputa por el nombre', url: 'https://en.wikipedia.org/wiki/Son_Duk-sung', verif: 'S' },
  { id: 'wt', titulo: 'World Taekwondo: fundación en 1973 y nombre actual', url: 'https://en.wikipedia.org/wiki/World_Taekwondo', verif: 'S' },
  { id: 'olimpicos', titulo: 'Comité Olímpico Internacional: el Taekwondo en los Juegos', url: 'https://www.olympics.com/en/sports/taekwondo/', verif: 'S' },
  { id: 'itf', titulo: 'International Taekwon-Do Federation (1966)', url: 'https://itf-tkd.org/history-of-taekwon-do', verif: 'S' },
  { id: 'ley-2018', titulo: 'Korea Times (2018): el Taekwondo, arte marcial nacional por ley', url: 'https://www.koreatimes.co.kr/sports/20180402/taekwondo-is-koreas-national-martial-art-now-by-law', verif: 'S' },
  { id: 'choi-yong-sul', titulo: 'Choi Yong-sul y la discusión sobre su formación en Japón', url: 'https://en.wikipedia.org/wiki/Choi_Yong-sool', verif: 'S' },
  { id: 'mpva', titulo: 'Ministerio de Asuntos de Patriotas y Veteranos de Corea: Colombia en la Guerra de Corea', url: 'https://www.mpva.go.kr/english/contents.do?key=1380', verif: 'S' },
  { id: 'cancilleria', titulo: 'Cancillería de Colombia: relaciones con la República de Corea desde el 10 de marzo de 1962', url: 'https://cancilleria.gov.co/politica-exterior/asuntos-bilaterales/asia/republica-de-corea', verif: 'S' },
  { id: 'polideportes', titulo: 'Polideportes (Politécnico Grancolombiano): la llegada del Taekwondo a Colombia', url: 'https://revistas.poligran.edu.co/index.php/libros/article/download/2464/2342/6037', verif: 'NV' },
];

export const numeroDe = (id: string): number => {
  const i = fuentes.findIndex((f) => f.id === id);
  if (i < 0) throw new Error(`Fuente desconocida en la historia: ${id}`);
  return i + 1;
};

/**
 * Trigramas de las formas Taegeuk, de arriba abajo (1 = línea entera, 0 = partida).
 * TODO(club): un maestro confirma los significados que se enseñan en el club (HERITAGE §2.4).
 */
export const trigramas = {
  geon: { ko: '건', rom: 'geon', es: 'cielo', lineas: [1, 1, 1] },
  tae: { ko: '태', rom: 'tae', es: 'lago, la alegría', lineas: [0, 1, 1] },
  ri: { ko: '리', rom: 'ri', es: 'fuego', lineas: [1, 0, 1] },
  jin: { ko: '진', rom: 'jin', es: 'trueno', lineas: [0, 0, 1] },
  son: { ko: '손', rom: 'son', es: 'viento', lineas: [1, 1, 0] },
  gam: { ko: '감', rom: 'gam', es: 'agua', lineas: [0, 1, 0] },
} as const;
export type Trigrama = keyof typeof trigramas;

export const capitulos: { id: string; n: string; trigrama: Trigrama; titulo: string }[] = [
  { id: 'el-nombre', n: 'I', trigrama: 'geon', titulo: 'El nombre' },
  { id: 'antes-del-nombre', n: 'II', trigrama: 'tae', titulo: 'Antes del nombre' },
  { id: 'los-kwan', n: 'III', trigrama: 'ri', titulo: 'Los kwan' },
  { id: 'un-nombre-una-casa', n: 'IV', trigrama: 'jin', titulo: 'Un nombre, una casa, un deporte' },
  { id: 'el-mundo-y-el-hapkido', n: 'V', trigrama: 'son', titulo: 'El mundo, y el Hapkido' },
  { id: 'bogota-y-tu', n: 'VI', trigrama: 'gam', titulo: 'Bogotá, y tú' },
];

/** Lugares del mapa. Solo los que tienen fuente; Chungju (taekkyeon) espera confirmación. */
export const lugares: {
  id: string;
  nombre: string;
  ko?: string;
  pais: string;
  lon: number;
  lat: number;
  texto: string;
  fuente: string;
  /** Hacia dónde va la etiqueta en el mapa, para que no se pisen. */
  etiqueta: 'izq' | 'der';
}[] = [
  { id: 'jian', nombre: "Ji'an", pais: 'China', lon: 126.18, lat: 41.12, etiqueta: 'der', fuente: 'goguryeo', texto: 'Tumbas del reino de Goguryeo (s. IV–VII). En el mural de Gakjeochong, dos hombres luchan ssireum.' },
  { id: 'pyongyang', nombre: 'Pyongyang', ko: '평양', pais: 'Corea del Norte', lon: 125.76, lat: 39.04, etiqueta: 'der', fuente: 'goguryeo', texto: 'La otra parte del conjunto de tumbas de Goguryeo, Patrimonio Mundial desde 2004.' },
  { id: 'seul', nombre: 'Seúl', ko: '서울', pais: 'Corea del Sur', lon: 126.98, lat: 37.57, etiqueta: 'der', fuente: 'kukkiwon-1972', texto: 'Aquí abrieron los primeros kwan (1944–1946), entre ellos la escuela que se volvió Chang Moo Kwan, y aquí está el Kukkiwon (1972).' },
  { id: 'suwon', nombre: 'Suwon', ko: '수원', pais: 'Corea del Sur', lon: 127.03, lat: 37.26, etiqueta: 'izq', fuente: 'hwaseong', texto: 'El rey Jeongjo, el mismo que encargó el manual de 1790, levantó aquí la fortaleza de Hwaseong.' },
  { id: 'daegu', nombre: 'Daegu', ko: '대구', pais: 'Corea del Sur', lon: 128.6, lat: 35.87, etiqueta: 'der', fuente: 'seo-bok-seob', texto: 'En 1948, Choi Yong-sul empezó a enseñar aquí lo que luego se llamaría Hapkido.' },
  { id: 'muju', nombre: 'Muju', ko: '무주', pais: 'Corea del Sur', lon: 127.66, lat: 36.01, etiqueta: 'izq', fuente: 'club', texto: 'En el Taekwondowon de Muju se formó uno de los maestros de IN NAE DO.' },
];

/** El lazo entre Corea y Colombia: cronología, no ruta (HERITAGE §2.6). */
export const lazo: { anio: string; texto: string; fuente: string; porConfirmar?: boolean }[] = [
  { anio: '1951', texto: 'El Batallón Colombia combate en la Guerra de Corea. Colombia es el único país de América Latina que envía tropas.', fuente: 'mpva' },
  { anio: '1962', texto: 'El 10 de marzo, Colombia y la República de Corea abren relaciones diplomáticas.', fuente: 'cancilleria' },
  { anio: '1964', texto: 'Llegan a Colombia los primeros maestros coreanos de Taekwondo, con clases en Bogotá y Medellín.', fuente: 'polideportes', porConfirmar: true },
];

import { club } from './club';
import { historiaPublicada } from '../lib/historia';

/**
 * Menú del sitio: una sola fuente para el encabezado (Header.astro) y para la prueba de árbol (/prueba-de-uso/).
 * Si cambia el menú, la prueba con usuarios mide el menú nuevo sin tocar nada más (PRUEBAS_CON_USUARIOS §3).
 * Etiquetas claras, nada poético: "poesía en titulares, claridad en menús" (PSYCHOLOGY §2.1).
 */
export interface EnlaceMenu {
  href: string;
  label: string;
  ko?: string;
  texto: string;
  n?: string;
  /** Secciones dentro de la página. Solo las usa la prueba de árbol, como tercer nivel. */
  secciones?: { href: string; label: string }[];
}

export function menu({ hayRevista }: { hayRevista: boolean }) {
  const { contacto } = club;
  const programas: EnlaceMenu[] = [
    {
      n: '01',
      href: '/taekwondo/',
      label: 'Taekwondo',
      ko: '태권도',
      texto: 'Niños, jóvenes y adultos. Equipo de competencia.',
      secciones: [
        { href: '/taekwondo/#ninos', label: 'Niños' },
        { href: '/taekwondo/#jovenes-y-adultos', label: 'Jóvenes y adultos' },
        { href: '/taekwondo/#competencia', label: 'Competencia' },
      ],
    },
    { n: '02', href: '/hapkido/', label: 'Hapkido', ko: '합기도', texto: 'Luxaciones y proyecciones: la técnica pesa más que la fuerza.' },
    { n: '03', href: '/defensa-personal/', label: 'Defensa personal', texto: 'Liberaciones, controles, caídas y distancia.' },
    { n: '04', href: '/estructura-vital/', label: 'Estructura Vital', texto: 'Nuestro programa propio de formación física y mental.' },
  ];
  const clubLinks: EnlaceMenu[] = [
    { href: '/el-club/', label: 'Filosofía e historia', ko: '인내도', texto: 'Qué significa el nombre y qué nos respalda.' },
    { href: '/maestros/', label: 'Maestros', ko: '사범님', texto: 'Quién enseña y con qué grado.' },
    ...(historiaPublicada
      ? [{ href: '/historia/', label: 'Historia', texto: 'Del Taekwondo y el Hapkido, de Corea a Bogotá, con fuentes.' }]
      : []),
    { href: '/sede/', label: 'Cómo llegar', ko: '도장', texto: [contacto.direccion, contacto.localidad].filter(Boolean).join(', ') },
    { href: '/preguntas-frecuentes/', label: 'Preguntas frecuentes', texto: 'Qué llevar, experiencia previa y respaldo de los grados.' },
    ...(hayRevista ? [{ href: '/do-jang/', label: 'DO JANG, la revista', texto: 'Técnica, filosofía y comunidad.' }] : []),
  ];
  /** Bajo "Entrenar", para quien llega por primera vez. En el celular también van en una lista aparte. */
  const practicas = [
    { href: '/horarios-y-precios/', label: 'Horarios y precios' },
    { href: '/clase-de-prueba/', label: 'Así funciona la clase de prueba' },
  ];
  return { programas, clubLinks, practicas };
}

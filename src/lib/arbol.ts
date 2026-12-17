import type { EnlaceMenu } from '../data/navegacion';

/**
 * Prueba de árbol sin moderador (PRUEBAS_CON_USUARIOS §3). La persona busca en el menú real, escrito como lista
 * y sin diseño, y al final envía el resultado al club por WhatsApp. No se guarda nada en un servidor ni se pide
 * el nombre. Este archivo es puro: lo usan la página (/prueba-de-uso/), las pruebas y el script que suma los
 * resultados (scripts/resultados-arbol.ts).
 */

export interface Nodo {
  /** Identificador corto y legible: la ruta sin barras (`taekwondo#ninos`) o el nombre de la rama (`entrenar`). */
  id: string;
  label: string;
  hijos?: Nodo[];
}

export interface Tarea {
  n: number;
  texto: string;
  /** Hojas que cuentan como acierto. */
  destinos: string[];
  /** Ramas de primer nivel que cuentan como primer clic correcto. */
  primerClic: string[];
}

export const VERSION = 'v1';
export const ENCABEZADO = `Prueba de árbol IN NAE DO · ${VERSION}`;

export const grupos = [
  { id: 'padres', label: 'Soy mamá o papá y no conozco el club' },
  { id: 'jovenes', label: 'Tengo entre 15 y 25 años y no entreno aquí' },
  { id: 'club', label: 'Entreno en el club, o alguien de mi familia' },
  { id: 'otro', label: 'Otro' },
] as const;

export const idDeRuta = (href: string) => href.replace(/^\/|\/$/g, '').replace('/#', '#').replace(/\//g, '-') || 'inicio';

const hoja = (e: { href: string; label: string }): Nodo => ({ id: idDeRuta(e.href), label: e.label });

/** El árbol sale del mismo menú que ve la gente en el encabezado (src/data/navegacion.ts). */
export function arbolDesdeMenu(m: { programas: EnlaceMenu[]; clubLinks: EnlaceMenu[]; practicas: { href: string; label: string }[] }): Nodo[] {
  return [
    {
      id: 'entrenar',
      label: 'Entrenar',
      hijos: [
        ...m.programas.map((p) =>
          p.secciones ? { id: idDeRuta(p.href), label: p.label, hijos: p.secciones.map(hoja) } : hoja(p),
        ),
        ...m.practicas.map(hoja),
      ],
    },
    { id: 'club', label: 'El club', hijos: m.clubLinks.map(hoja) },
    { id: 'sede', label: 'Cómo llegar' },
    { id: 'whatsapp', label: 'Clase de prueba (WhatsApp)' },
  ];
}

/** Las 7 tareas del protocolo, con sus respuestas correctas (PRUEBAS_CON_USUARIOS §3). */
export const tareas: Tarea[] = [
  { n: 1, texto: 'Tu hijo de 8 años quiere empezar. ¿Dónde miras si hay un grupo para él?', destinos: ['taekwondo#ninos'], primerClic: ['entrenar'] },
  { n: 2, texto: '¿Dónde averiguas cuánto cuesta?', destinos: ['horarios-y-precios', 'preguntas-frecuentes'], primerClic: ['entrenar', 'club'] },
  { n: 3, texto: 'Quieres probar una clase antes de pagar. ¿Dónde vas?', destinos: ['clase-de-prueba', 'whatsapp'], primerClic: ['entrenar', 'whatsapp'] },
  { n: 4, texto: 'Te interesa aprender a defenderte en la calle. ¿Dónde miras?', destinos: ['defensa-personal', 'hapkido'], primerClic: ['entrenar'] },
  { n: 5, texto: 'Quieres saber quién enseña y qué grado tiene.', destinos: ['maestros'], primerClic: ['club'] },
  { n: 6, texto: '¿Dónde ves si el club está avalado por alguna entidad?', destinos: ['el-club'], primerClic: ['club'] },
  { n: 7, texto: 'No sabes cómo llegar al dojang, el lugar donde se entrena.', destinos: ['sede'], primerClic: ['sede', 'club'] },
];

export interface Respuesta {
  n: number;
  /** Primera rama de primer nivel que abrió (o eligió, si es una hoja de primer nivel). */
  primera: string | null;
  /** Hoja elegida; null si respondió "No sé". */
  destino: string | null;
  segundos: number;
  /** true si abrió otra rama de primer nivel antes de responder. */
  vueltas: boolean;
}

export function codificar(grupo: string, respuestas: Respuesta[]): string {
  const lineas = [...respuestas]
    .sort((a, b) => a.n - b.n)
    .map((r) => `${r.n}: ${r.destino ? `${r.primera} > ${r.destino}` : '(no sé)'} · ${r.segundos} s · ${r.vueltas ? 'con vueltas' : 'directo'}`);
  return [ENCABEZADO, `grupo: ${grupo}`, ...lineas].join('\n');
}

const LINEA = /^(\d+): (?:(\S+) > (\S+)|\(no sé\)) · (\d+) s · (directo|con vueltas)$/;

/** Lee uno o varios resultados pegados desde WhatsApp. Ignora lo que no sea parte de un resultado. */
export function decodificar(texto: string): { grupo: string; respuestas: Respuesta[] }[] {
  const bloques = texto.split(/(?=Prueba de árbol IN NAE DO)/).filter((b) => b.startsWith('Prueba de árbol IN NAE DO'));
  return bloques.map((b) => {
    const lineas = b.split('\n').map((l) => l.trim());
    const grupo = lineas.find((l) => l.startsWith('grupo: '))?.slice(7) ?? 'otro';
    const respuestas = lineas.flatMap((l) => {
      const m = LINEA.exec(l);
      return m ? [{ n: Number(m[1]), primera: m[2] ?? null, destino: m[3] ?? null, segundos: Number(m[4]), vueltas: m[5] === 'con vueltas' }] : [];
    });
    return { grupo, respuestas };
  });
}

/** Por tarea: aciertos de destino y de primer clic, respuestas directas y mediana de tiempo. */
export function resumir(personas: { grupo: string; respuestas: Respuesta[] }[]) {
  return tareas.map((t) => {
    const rs = personas.flatMap((p) => p.respuestas.filter((r) => r.n === t.n));
    const n = rs.length;
    const pct = (k: number) => (n ? Math.round((100 * k) / n) : 0);
    const tiempos = rs.map((r) => r.segundos).sort((a, b) => a - b);
    const mediana = n ? (n % 2 ? tiempos[(n - 1) / 2]! : Math.round((tiempos[n / 2 - 1]! + tiempos[n / 2]!) / 2)) : 0;
    return {
      n: t.n,
      texto: t.texto,
      personas: n,
      destino: pct(rs.filter((r) => r.destino && t.destinos.includes(r.destino)).length),
      primerClic: pct(rs.filter((r) => r.primera && t.primerClic.includes(r.primera)).length),
      directo: pct(rs.filter((r) => !r.vueltas).length),
      medianaSegundos: mediana,
    };
  });
}

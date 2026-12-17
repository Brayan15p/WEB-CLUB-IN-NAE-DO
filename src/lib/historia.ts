/**
 * Puerta de publicación de /historia/ (fase 3 de "The Art of Perseverance"). Solo depende de los datos (no de
 * import.meta.env), para que astro.config.mjs pueda leerla y decidir el sitemap.
 *
 * - En revisión (desarrollo, vistas previas, PROTOTIPOS=1): la página existe, con noindex, y muestra en rojo
 *   cada cosa que falta. Esas marcas salen de `pendientes()`: una sola lista, la misma que lee el club.
 * - Publicada (producción): solo cuando el club la aprobó y un maestro firmó la revisión. Si en ese momento
 *   queda algo que bloquea, `verificarPublicable()` hace fallar el build con la lista. Nunca sale a la web
 *   pública una página con un "por confirmar".
 */
import { decisiones, fuentes, lazo, archivo } from '../data/historia';

export type Pendiente = {
  id: string;
  /** Qué falta, dicho para el club. */
  texto: string;
  /** true: impide publicar. false: en producción simplemente no se muestra ese cuadro o se usa la alternativa. */
  bloquea: boolean;
};

type Estado = {
  decisiones: typeof decisiones;
  fuentes: typeof fuentes;
  lazo: typeof lazo;
  archivo: typeof archivo;
};

const estadoActual: Estado = { decisiones, fuentes, lazo, archivo };

/** Todo lo que falta, en el orden en que aparece en la página. Función pura: se prueba con estados de ejemplo. */
export function pendientes(e: Estado = estadoActual): Pendiente[] {
  const lista: Pendiente[] = [];
  if (!e.decisiones.fraseAprobada)
    lista.push({ id: 'frase', bloquea: true, texto: 'Aprobar la frase “La perseverancia es un camino.” (BRAND_STRATEGY §3).' });
  if (!e.decisiones.trigramasConfirmados)
    lista.push({ id: 'trigramas', bloquea: true, texto: 'Un maestro confirma el significado de los seis trigramas (HERITAGE §2.4).' });
  for (const obra of e.archivo.filter((o) => !o.verificado))
    lista.push({
      id: `obra-${obra.id}`,
      bloquea: false,
      texto: `Licencia de la imagen de “${obra.titulo}”. Mientras no esté verificada, va una ficha tipográfica.`,
    });
  if (e.decisiones.linajeChangMooKwan === 'pendiente')
    lista.push({
      id: 'linaje',
      bloquea: true,
      texto: 'Confirmar que este es el linaje que el club quiere contar (HERITAGE §6.1). Si no, el recuadro se quita.',
    });
  for (const h of e.lazo.filter((h) => h.porConfirmar))
    lista.push({ id: `lazo-${h.anio}`, bloquea: true, texto: `Confirmar el hito de ${h.anio} (una sola fuente) o quitarlo.` });
  lista.push({
    id: 'eslabon',
    bloquea: false,
    texto:
      'Nuestro eslabón (la cadena de maestros de IN NAE DO hasta Corea) y los valores con las palabras del club. Salen de la entrevista con los maestros (HERITAGE §6).',
  });
  for (const f of e.fuentes.filter((f) => f.verif === 'NV'))
    lista.push({ id: `fuente-${f.id}`, bloquea: true, texto: `Verificar la fuente “${f.titulo}” o quitar lo que se apoya en ella.` });
  if (!e.decisiones.revisadoPor)
    lista.push({ id: 'revision', bloquea: true, texto: 'Firma del maestro que revisa la historia.' });
  if (!e.decisiones.aprobadaPorClub)
    lista.push({ id: 'aprobacion', bloquea: true, texto: 'Aprobación del club para publicar la página.' });
  return lista;
}

/** La página es pública solo con la aprobación del club y la firma de un maestro. */
export const esPublicable = (e: Estado = estadoActual): boolean =>
  Boolean(e.decisiones.aprobadaPorClub && e.decisiones.revisadoPor);

/** Lanza un error con todo lo que bloquea si se intenta publicar con pendientes. */
export function verificarPublicable(e: Estado = estadoActual): void {
  if (!esPublicable(e)) return;
  const bloqueos = pendientes(e).filter((p) => p.bloquea);
  if (bloqueos.length > 0)
    throw new Error(`/historia/ no se puede publicar todavía:\n${bloqueos.map((p) => `- ${p.texto}`).join('\n')}`);
}

export const historiaPublicada = esPublicable();

/** En revisión se ven las marcas de lo que falta; publicada, no. */
export const historiaEnRevision = !historiaPublicada;

/** Texto de un pendiente por id, solo mientras la página está en revisión y el pendiente sigue abierto. */
export const pendiente = (id: string): Pendiente | undefined =>
  historiaEnRevision ? pendientes().find((p) => p.id === id) : undefined;

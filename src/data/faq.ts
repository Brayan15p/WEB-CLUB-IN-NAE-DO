/**
 * Preguntas frecuentes generales. Solo respuestas con respaldo en datos del club o conocimiento general
 * verificable; lo que depende del club y no está confirmado va como `null` (no se muestra).
 */
import { club, direccionCompleta } from './club';

const maestrosKukkiwon = club.maestros.filter((m) => m.valor.grados.some((g) => g.includes('Kukkiwon'))).length;

export const faqGeneral: { q: string; a: string | null }[] = [
  {
    q: '¿Dónde queda el club?',
    a: `En ${direccionCompleta}. Escríbenos o llámanos al ${club.contacto.telefono} y te indicamos cómo llegar.`,
  },
  {
    q: '¿Cómo agendo una clase de prueba?',
    a: `Escríbenos por WhatsApp o llámanos al ${club.contacto.telefono}. Te contamos los horarios del grupo que te sirve y acordamos el día.`,
  },
  {
    q: '¿Necesito experiencia previa?',
    a: 'No. Todos empiezan con cinturón blanco. La clase se adapta a tu nivel y avanzas a tu ritmo, grado a grado.',
  },
  {
    q: '¿Qué diferencia hay entre Taekwondo y Hapkido?',
    a: 'El Taekwondo se reconoce por sus patadas y es deporte olímpico. El Hapkido se centra en luxaciones, proyecciones y defensa personal, y la fuerza no es lo principal. En IN NAE DO puedes entrenar ambos.',
  },
  {
    q: '¿Los grados que obtenga son reconocidos?',
    a: `El club tiene ${maestrosKukkiwon} maestros con grado Kukkiwon, la sede mundial del Taekwondo, y maestros certificados como examinadores Poom/Dan. Pregúntanos por el proceso de certificación de cada grado.`,
  },
  {
    q: '¿El club tiene respaldo institucional?',
    a: 'Sí. Tiene personería jurídica (Res. 585 de 2017), reconocimiento deportivo del IDRD para Taekwondo y para Hapkido, y está afiliado a la Liga de Taekwondo de Bogotá.',
  },
  {
    q: '¿Desde qué edad se puede entrenar?',
    a: null, // TODO(club): edad mínima por programa.
  },
  {
    q: '¿Cuánto cuesta?',
    a: null, // TODO(club): mensualidad, inscripción, uniforme y exámenes.
  },
  {
    q: '¿Qué debo llevar a la primera clase?',
    a: 'Ropa deportiva cómoda y agua; en el tatami se entrena descalzo. Si necesitas algo más, te lo decimos al confirmar tu clase.', // TODO(club): confirmar si se presta dobok.
  },
];

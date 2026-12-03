import type { APIRoute } from 'astro';
import { club, direccionCompleta } from '../data/club';
import { piezasPublicadas } from '../lib/dojang';
import { historiaPublicada } from '../lib/historia';

/**
 * llms.txt (propuesta llmstxt.org): resumen en Markdown para asistentes de IA.
 * Es experimental y de bajo costo (SEO_GEO_AEO_STRATEGY; RESEARCH_TO_WEB_PLAN §3.4): no promete nada.
 * Solo repite datos que ya están visibles en el sitio y sale de las mismas fuentes (src/data).
 * No incluye páginas con noindex ni borradores.
 */
export const GET: APIRoute = async () => {
  const u = (path: string) => new URL(path, club.url).href;
  const publicadas = await piezasPublicadas();

  const maestros = club.maestros.map((m) => `- [${m.valor.nombre}](${u(`/maestros/${m.valor.slug}/`)}): ${m.valor.rol}. ${m.valor.grados.join('; ')}.`);
  const credenciales = club.credenciales.map((c) => `- ${c.valor.titulo}: ${c.valor.detalle} (${c.valor.entidad}).`);

  const lineas = [
    `# ${club.nombre} (${club.nombreCoreano})`,
    '',
    `> ${club.descriptor} en ${club.ciudad}, Colombia. ${club.firma}: 인내 (in-nae) significa perseverancia y 도 (do), camino. Clases de Taekwondo, Hapkido y defensa personal para niños, jóvenes y adultos.`,
    '',
    `Sede: ${direccionCompleta}. Teléfono: ${club.contacto.telefono}. Correo: ${club.contacto.email}.`,
    'La primera clase es de prueba; se agenda por WhatsApp desde la página de clase de prueba.',
    '',
    '## Entrenar',
    '',
    `- [Taekwondo](${u('/taekwondo/')}): arte marcial coreano y deporte olímpico; grupos por edad y equipo de competencia.`,
    `- [Hapkido](${u('/hapkido/')}): luxaciones, proyecciones y defensa personal donde la técnica pesa más que la fuerza.`,
    `- [Defensa personal](${u('/defensa-personal/')}): basada en Hapkido y Taekwondo: liberaciones, controles, caídas y distancia.`,
    `- [Estructura Vital](${u('/estructura-vital/')}): programa pedagógico propio del club: formación física y mental con estudio filosófico e histórico.`,
    '',
    '## Empezar',
    '',
    `- [Clase de prueba](${u('/clase-de-prueba/')}): qué esperar, qué llevar y cómo agendar.`,
    `- [Cómo llegar](${u('/sede/')}): dirección y mapa.`,
    `- [Preguntas frecuentes](${u('/preguntas-frecuentes/')})`,
    `- [Glosario del dojang: palabras coreanas del Taekwondo y el Hapkido](${u('/glosario/')})`,
    '',
    '## El club',
    '',
    `- [Filosofía, historia y respaldo institucional](${u('/el-club/')})`,
    ...(historiaPublicada
      ? [`- [Historia del Taekwondo y el Hapkido, de Corea a Bogotá](${u('/historia/')}): contada con fuentes; lo discutido se marca como tal.`]
      : []),
    `- [Maestros](${u('/maestros/')})`,
    ...maestros,
    '',
    '### Respaldo documentado',
    '',
    ...credenciales,
  ];

  if (publicadas.length > 0) {
    lineas.push('', '## DO JANG, la revista', '', ...publicadas.map((p) => `- [${p.data.titulo}](${u(`/do-jang/${p.id}/`)}): ${p.data.bajada}`));
  }

  lineas.push(
    '',
    '## Optional',
    '',
    `- [Tratamiento de datos personales](${u('/tratamiento-de-datos/')})`,
    `- [Aviso de privacidad](${u('/privacidad/')})`,
    `- [Instagram](${club.contacto.instagram})`,
    `- [Facebook](${club.contacto.facebook})`,
    '',
  );

  return new Response(lineas.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

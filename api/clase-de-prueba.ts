/**
 * Función de Vercel: recibe la solicitud de clase de prueba y la envía por correo al club.
 * Es la única parte del sitio que corre en servidor (TECHNICAL_ARCHITECTURE §7: SSG + un endpoint).
 *
 * - No guarda nada: valida, envía el correo y olvida. No escribe datos personales en los logs.
 * - Anti-spam sin terceros ni cookies: campo trampa, tiempo mínimo de llenado y límite por IP.
 * - Funciona con JavaScript (responde JSON) y sin él (redirige a una página de confirmación o de error).
 * - Si falta la configuración del correo, responde 503 y el formulario ofrece WhatsApp con el mensaje escrito.
 *
 * Configuración en Vercel (Settings → Environment Variables), ver docs/engineering/LAUNCH.md §6:
 *   RESEND_API_KEY   clave de Resend (secreta; nunca en el repositorio)
 *   CONSULTAS_DESDE  remitente con dominio verificado en Resend, p. ej. "Web IN NAE DO <web@innaedo.com>"
 *   CONSULTAS_PARA   correo del club que recibe las solicitudes (por defecto, el correo público del club)
 */
import { club } from '../src/data/club.js';
import { legal } from '../src/data/legal.js';
import { HORARIOS, PROGRAMAS, validarSolicitud, type Solicitud } from '../src/lib/solicitud.js';

type Entorno = Partial<Record<'RESEND_API_KEY' | 'CONSULTAS_DESDE' | 'CONSULTAS_PARA', string>>;
type Dependencias = {
  entorno: Entorno;
  enviar: typeof fetch;
  ahora: () => number;
};

/** Menos de esto entre que carga la página y se envía: lo llenó un robot. */
export const TIEMPO_MINIMO_MS = 2500;
const LIMITE_POR_IP = 5;
const VENTANA_MS = 10 * 60 * 1000;

const PAGINA_RECIBIDO = '/clase-de-prueba/recibido/';
const PAGINA_NO_ENVIADO = '/clase-de-prueba/no-enviado/';

async function leerDatos(request: Request): Promise<{ datos: Record<string, unknown>; conJs: boolean }> {
  const tipo = request.headers.get('content-type') ?? '';
  if (tipo.includes('application/json')) {
    const json: unknown = await request.json();
    return { datos: json && typeof json === 'object' ? (json as Record<string, unknown>) : {}, conJs: true };
  }
  const form = await request.formData();
  return { datos: Object.fromEntries([...form.entries()].map(([k, v]) => [k, typeof v === 'string' ? v : ''])), conJs: false };
}

function cuerpoCorreo(s: Solicitud, fecha: Date): string {
  return [
    'Nueva solicitud de clase de prueba desde la web.',
    '',
    `Nombre: ${s.nombre}`,
    `Teléfono: ${s.telefono}`,
    `Edad de quien va a entrenar: ${s.edad} años`,
    `Programa: ${PROGRAMAS[s.programa]}`,
    `Horario preferido: ${HORARIOS[s.horario]}`,
    '',
    // Prueba de la autorización (Decreto 1377, art. 8): fecha, versión de la política y canal.
    `Autorización de tratamiento de datos: sí, otorgada el ${fecha.toISOString()} en el formulario web,`,
    `política de tratamiento versión ${legal.version}. Conservar este correo como prueba.`,
    '',
    `Responder por WhatsApp: https://wa.me/57${s.telefono}`,
  ].join('\n');
}

export function crearManejador({ entorno, enviar, ahora }: Dependencias) {
  const intentos = new Map<string, number[]>();

  return async function manejar(request: Request): Promise<Response> {
    let lectura: Awaited<ReturnType<typeof leerDatos>>;
    try {
      lectura = await leerDatos(request);
    } catch {
      return Response.json({ ok: false, error: 'formato' }, { status: 400 });
    }
    const { datos, conJs } = lectura;
    const responder = (estado: number, cuerpo: Record<string, unknown>, destino: string) =>
      conJs ? Response.json(cuerpo, { status: estado }) : Response.redirect(new URL(destino, request.url), 303);

    // Anti-spam: si cae en la trampa, se responde "recibido" para no darle pistas al robot, y no se envía nada.
    const trampa = typeof datos['sitio_web'] === 'string' && datos['sitio_web'].trim() !== '';
    const inicio = Number(datos['t']);
    const muyRapido = Number.isFinite(inicio) && inicio > 0 && ahora() - inicio < TIEMPO_MINIMO_MS;
    if (trampa || muyRapido) return responder(200, { ok: true }, PAGINA_RECIBIDO);

    // Límite por IP (en memoria de cada instancia: frena ráfagas, no es un muro).
    const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0]?.trim() || 'desconocida';
    const recientes = (intentos.get(ip) ?? []).filter((t) => ahora() - t < VENTANA_MS);
    if (recientes.length >= LIMITE_POR_IP) return responder(429, { ok: false, error: 'limite' }, PAGINA_NO_ENVIADO);
    intentos.set(ip, [...recientes, ahora()]);

    const resultado = validarSolicitud(datos);
    if (!resultado.ok) return responder(400, { ok: false, error: 'validacion', errores: resultado.errores }, PAGINA_NO_ENVIADO);

    const { RESEND_API_KEY, CONSULTAS_DESDE } = entorno;
    if (!RESEND_API_KEY || !CONSULTAS_DESDE) {
      console.error('[clase-de-prueba] sin configurar: faltan RESEND_API_KEY o CONSULTAS_DESDE');
      return responder(503, { ok: false, error: 'sin-configurar' }, PAGINA_NO_ENVIADO);
    }

    const s = resultado.solicitud;
    try {
      const r = await enviar('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: CONSULTAS_DESDE,
          to: [entorno.CONSULTAS_PARA || club.contacto.email],
          subject: `Clase de prueba: ${PROGRAMAS[s.programa]} · ${s.nombre}`,
          text: cuerpoCorreo(s, new Date(ahora())),
        }),
      });
      if (!r.ok) {
        console.error(`[clase-de-prueba] el proveedor de correo respondió ${r.status}`);
        return responder(502, { ok: false, error: 'envio' }, PAGINA_NO_ENVIADO);
      }
    } catch {
      console.error('[clase-de-prueba] no se pudo contactar al proveedor de correo');
      return responder(502, { ok: false, error: 'envio' }, PAGINA_NO_ENVIADO);
    }
    return responder(200, { ok: true }, PAGINA_RECIBIDO);
  };
}

const manejar = crearManejador({
  entorno: process.env as Entorno,
  enviar: (...args) => fetch(...args),
  ahora: () => Date.now(),
});

export function POST(request: Request): Promise<Response> {
  return manejar(request);
}

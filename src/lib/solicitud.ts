/**
 * Solicitud de clase de prueba: contrato único entre el formulario (navegador) y el endpoint (servidor).
 * TypeScript puro, sin dependencias: lo importan la página, la función de Vercel (`api/`) y las pruebas.
 *
 * Minimización (TECHNICAL_ARCHITECTURE §8): solo lo necesario para responder. Nada de salud, documento,
 * colegio ni nombre del menor; para un niño se pide el nombre del adulto que escribe y la edad del alumno.
 */

export const PROGRAMAS = {
  taekwondo: 'Taekwondo',
  hapkido: 'Hapkido',
  'defensa-personal': 'Defensa personal',
  'estructura-vital': 'Estructura Vital',
  'no-se': 'Aún no sé, quiero que me recomienden',
} as const;

export const HORARIOS = {
  manana: 'Mañana',
  tarde: 'Tarde',
  noche: 'Noche',
  'fin-de-semana': 'Fin de semana',
  cualquiera: 'Cualquiera',
} as const;

export type Programa = keyof typeof PROGRAMAS;
export type Horario = keyof typeof HORARIOS;

export type Solicitud = {
  nombre: string;
  /** Celular o fijo colombiano normalizado a 10 dígitos (sin +57). */
  telefono: string;
  edad: number;
  programa: Programa;
  horario: Horario;
};

export type Campo = 'nombre' | 'telefono' | 'edad' | 'programa' | 'horario' | 'autoriza';
export type Errores = Partial<Record<Campo, string>>;

export const EDAD_MIN = 3;
export const EDAD_MAX = 99;

/** Quita espacios, guiones, puntos y paréntesis, y el indicativo de Colombia. */
export function normalizarTelefono(valor: string): string {
  const digitos = valor.replace(/[\s().-]/g, '').replace(/^\+?57(?=\d{10}$)/, '');
  return digitos;
}

const texto = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

/**
 * Valida datos crudos (JSON o formulario). Devuelve la solicitud limpia o los errores por campo,
 * con mensajes que dicen qué corregir (WCAG 3.3.1 y 3.3.3).
 */
export function validarSolicitud(
  datos: Record<string, unknown>,
): { ok: true; solicitud: Solicitud } | { ok: false; errores: Errores } {
  const errores: Errores = {};

  const nombre = texto(datos['nombre']).replace(/\s+/g, ' ');
  if (nombre.length < 2) errores.nombre = 'Escribe tu nombre.';
  else if (nombre.length > 80) errores.nombre = 'El nombre es muy largo: máximo 80 caracteres.';
  else if (!/^[\p{L}][\p{L}\p{M} '’.-]*$/u.test(nombre)) errores.nombre = 'Usa solo letras en el nombre.';

  const telefono = normalizarTelefono(texto(datos['telefono']));
  if (!telefono) errores.telefono = 'Escribe un celular o teléfono para responderte.';
  else if (!/^(3\d{9}|60\d{8})$/.test(telefono))
    errores.telefono = 'Revisa el número: un celular tiene 10 dígitos y empieza por 3 (por ejemplo, 321 000 0000).';

  const edadTexto = texto(datos['edad']) || (typeof datos['edad'] === 'number' ? String(datos['edad']) : '');
  const edad = Number(edadTexto);
  if (!edadTexto) errores.edad = 'Escribe la edad de quien va a entrenar.';
  else if (!Number.isInteger(edad) || edad < EDAD_MIN || edad > EDAD_MAX)
    errores.edad = `Escribe una edad entre ${EDAD_MIN} y ${EDAD_MAX} años.`;

  const programa = texto(datos['programa']);
  if (!(programa in PROGRAMAS)) errores.programa = 'Elige qué te interesa entrenar.';

  const horario = texto(datos['horario']) || 'cualquiera';
  if (!(horario in HORARIOS)) errores.horario = 'Elige un horario de la lista.';

  // La autorización tiene que ser una acción expresa (casilla no premarcada): Decreto 1377, art. 7.
  const autoriza = datos['autoriza'];
  if (!(autoriza === true || autoriza === 'si' || autoriza === 'on'))
    errores.autoriza = 'Para responderte necesitamos tu autorización para usar estos datos.';

  if (Object.keys(errores).length > 0) return { ok: false, errores };
  return {
    ok: true,
    solicitud: { nombre, telefono, edad, programa: programa as Programa, horario: horario as Horario },
  };
}

/** Mensaje de WhatsApp ya escrito con los datos de la solicitud (alternativa si el envío falla). */
export function mensajeWhatsApp(s: Partial<Solicitud>): string {
  const partes = ['Hola, quiero agendar una clase de prueba en IN NAE DO.'];
  if (s.nombre) partes.push(`Soy ${s.nombre}.`);
  if (s.programa && s.programa in PROGRAMAS) partes.push(`Me interesa: ${PROGRAMAS[s.programa]}.`);
  if (s.edad) partes.push(`Edad de quien va a entrenar: ${s.edad} años.`);
  if (s.horario && s.horario !== 'cualquiera' && s.horario in HORARIOS) partes.push(`Horario preferido: ${HORARIOS[s.horario].toLowerCase()}.`);
  return partes.join(' ');
}

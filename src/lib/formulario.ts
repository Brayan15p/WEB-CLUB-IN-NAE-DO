/**
 * ¿Se muestra el formulario de clase de prueba?
 *
 * El formulario envía un correo con Resend (api/clase-de-prueba.ts). Si en Vercel faltan RESEND_API_KEY o
 * CONSULTAS_DESDE, todo envío falla y la persona termina en "no se pudo enviar" después de llenar cuatro campos.
 * En ese caso la página ofrece en su lugar lo que sí funciona: llamar o escribir al correo del club.
 *
 * Fuera de Vercel (local y CI) siempre se muestra, para que sus pruebas sigan corriendo.
 * Al guardar las dos variables en Vercel (LAUNCH.md §6) y volver a desplegar, el formulario aparece sin tocar código.
 */
export function formularioActivo(env: Record<string, string | undefined> = process.env): boolean {
  if (!env['VERCEL_ENV']) return true;
  return Boolean(env['RESEND_API_KEY'] && env['CONSULTAS_DESDE']);
}

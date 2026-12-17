/**
 * Prototipos de diseño (fase 2 de "The Art of Perseverance"): páginas que el club revisa antes de aprobarlas.
 * Se construyen solo en desarrollo, en las vistas previas de Vercel y cuando se pide explícitamente
 * (PROTOTIPOS=1, como hace el CI para probarlas). Nunca en un build de producción: aunque el código se
 * integre a main, la página no existe en la web pública hasta que se apruebe y se quite esta puerta.
 */
export const mostrarPrototipos =
  import.meta.env.DEV ||
  (typeof process !== 'undefined' && (process.env['VERCEL_ENV'] === 'preview' || process.env['PROTOTIPOS'] === '1'));

// Fontsource expone sus CSS vía "exports" ("./*" → "./*.css") sin tipos.
declare module '@fontsource-variable/*';

interface ImportMetaEnv {
  /** "1" para mostrar marcas de "Sin verificar" en previews de revisión. */
  readonly PUBLIC_REVIEW?: string;
  /** Ruta del script de Vercel Web Analytics (la muestra el panel al activarlo), p. ej. "/abc123/script.js". */
  readonly PUBLIC_ANALITICA_SRC?: string;
  /** Ruta del script de Vercel Speed Insights (la muestra el panel al activarlo). */
  readonly PUBLIC_VELOCIDAD_SRC?: string;
}

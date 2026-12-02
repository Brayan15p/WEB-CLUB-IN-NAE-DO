// Fontsource expone sus CSS vía "exports" ("./*" → "./*.css") sin tipos.
declare module '@fontsource-variable/*';

interface ImportMetaEnv {
  /** "1" para mostrar marcas de "Sin verificar" en previews de revisión. */
  readonly PUBLIC_REVIEW?: string;
}

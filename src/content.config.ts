import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * DO JANG: la revista del club (SEO_GEO_AEO_STRATEGY §5; MASTER §14).
 * Contrato editorial: cada pieza tiene autor, fecha, categoría y fuentes. `borrador: true` no se
 * publica en producción (solo en desarrollo y en previews) hasta que un maestro la apruebe.
 */
const doJang = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/do-jang' }),
  schema: z.object({
    titulo: z.string().min(10).max(90),
    bajada: z.string().min(50).max(200),
    categoria: z.enum(['Empezar', 'Taekwondo', 'Hapkido', 'Defensa personal', 'Filosofía', 'Ciencia', 'Comunidad', 'Competencia']),
    autor: z.string(),
    /** Maestro que revisó y aprobó la pieza. Obligatorio para publicar (no borrador). */
    revisadoPor: z.string().nullable(),
    fecha: z.coerce.date(),
    actualizado: z.coerce.date().optional(),
    borrador: z.boolean(),
    fuentes: z.array(z.object({ titulo: z.string(), url: z.url().optional() })).min(1),
  }).refine((d) => d.borrador || d.revisadoPor, {
    message: 'Una pieza publicada (borrador: false) necesita revisadoPor (un maestro del club).',
  }),
});

export const collections = { doJang };

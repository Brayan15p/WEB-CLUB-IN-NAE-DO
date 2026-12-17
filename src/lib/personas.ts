import { club } from '../data/club';

type Maestro = (typeof club.maestros)[number]['valor'];

/** JSON-LD Person de un maestro. Solo datos visibles en su ficha (grados y formación publicados). */
export function personaJsonLd(m: Maestro) {
  const url = new URL(`/maestros/${m.slug}/`, club.url).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    mainEntity: {
      '@type': 'Person',
      '@id': `${url}#persona`,
      name: m.nombre,
      jobTitle: `${m.titulo} · ${m.rol}`,
      worksFor: { '@id': `${club.url}/#club` },
      knowsAbout: m.disciplinas,
      hasCredential: [...m.grados, ...m.formacion].map((name) => ({
        '@type': 'EducationalOccupationalCredential',
        name,
      })),
    },
  };
}

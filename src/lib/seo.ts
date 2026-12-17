import { club } from '../data/club';

/** JSON-LD BreadcrumbList a partir de las migas visibles (el schema refleja lo que se ve). */
export function breadcrumbJsonLd(crumbs: { href: string; label: string }[]) {
  const items = [{ href: '/', label: 'Inicio' }, ...crumbs];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: new URL(c.href, club.url).href,
    })),
  };
}

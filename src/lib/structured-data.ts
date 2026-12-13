import { faqSection } from '@/content/dudas';
import { productoHero } from '@/content/producto';
import { seoPages, type SeoPath } from '@/content/seo';
import { absoluteUrl } from '@/lib/site-url';

const organizationId = absoluteUrl('/#organization');
const websiteId = absoluteUrl('/#website');
// Perfiles oficiales de la marca (los mismos del pie de página). Pendientes: ver CONTENIDO_A_CONFIRMAR.md.
const sameAs: string[] = [];
export const globalStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: 'OLIVA IA',
      url: absoluteUrl('/'),
      logo: absoluteUrl('/images/oliva-logo.png'),
      sameAs,
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: 'OLIVA IA',
      url: absoluteUrl('/'),
      inLanguage: 'es',
      publisher: { '@id': organizationId },
    },
  ],
};

export function pageStructuredData(path: Exclude<SeoPath, '/'>): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      '@id': absoluteUrl(`${path}#breadcrumb`),
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: seoPages[path].label, item: absoluteUrl(path) },
      ],
    },
  ];
  if (path === '/producto')
    graph.push({
      '@type': 'Service',
      '@id': absoluteUrl('/producto#servicio'),
      name: 'OLIVA IA',
      url: absoluteUrl('/producto'),
      description: productoHero.text,
      provider: { '@id': organizationId },
      serviceType: 'Automatización con inteligencia artificial',
      inLanguage: 'es',
    });
  if (path === '/dudas')
    graph.push({
      '@type': 'FAQPage',
      '@id': absoluteUrl('/dudas#faq'),
      url: absoluteUrl('/dudas'),
      inLanguage: 'es',
      isPartOf: { '@id': websiteId },
      // Las respuestas publicadas aquí son exactamente las que muestra la página de Dudas.
      mainEntity: faqSection.items.map(([name, text]) => ({
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
    });
  if (path === '/contacto')
    graph.push({
      '@type': 'ContactPage',
      '@id': absoluteUrl('/contacto#page'),
      url: absoluteUrl('/contacto'),
      name: seoPages[path].title,
      inLanguage: 'es',
      about: { '@id': organizationId },
      isPartOf: { '@id': websiteId },
    });
  return { '@context': 'https://schema.org', '@graph': graph };
}

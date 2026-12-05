import { CONTACT, SITE_URL } from '@/data/contact';
import { EMPRESAS_PAGE_URL, SCHOOLS_PAGE_URL } from '@/data/plans';
import { PRICED_PLAN_OFFERS, buildPricedOffer } from './LocalBusinessSchema';

/**
 * Breadcrumb and Service for /empresas. The offers are the same priced plan
 * offers the global LocalBusiness publishes, so the two cannot disagree.
 * The FAQPage schema is rendered by MaintenanceFaq, next to the questions.
 */
export default function EmpresasSchema() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Empresas y colegios', item: EMPRESAS_PAGE_URL },
    ],
  };

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Mantenimiento de Computadores y Soporte Técnico para Empresas en Montería',
    serviceType: 'Soporte técnico y mantenimiento preventivo de computadores para empresas',
    description:
      'Planes mensuales de mantenimiento preventivo de computadores para negocios, oficinas, consultorios, comercios y colegios en Montería, con visitas programadas, soporte remoto y auditoría inicial.',
    url: EMPRESAS_PAGE_URL,
    provider: { '@id': `${SITE_URL}/#localbusiness` },
    areaServed: [
      { '@type': 'City', name: CONTACT.city },
      { '@type': 'AdministrativeArea', name: CONTACT.region },
    ],
    audience: { '@type': 'BusinessAudience', name: 'Empresas, oficinas, comercios y colegios' },
    isRelatedTo: {
      '@type': 'Service',
      name: 'Mantenimiento de salas de sistemas',
      url: SCHOOLS_PAGE_URL,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Planes de mantenimiento para empresas',
      itemListElement: PRICED_PLAN_OFFERS.map(buildPricedOffer),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumb, service]) }}
    />
  );
}

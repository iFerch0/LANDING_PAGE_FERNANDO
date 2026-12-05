import React from 'react';
import { CONTACT, SITE_URL } from '@/data/contact';
import {
  WEB_PAGE_URL,
  webFaq,
  webMaintenance,
  webPackages,
  webPresencePack,
} from '@/data/webServices';

export default function WebDevSchema() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Desarrollo web', item: WEB_PAGE_URL },
    ],
  };

  const offer = (name: string, description: string, price: number) => ({
    '@type': 'Offer',
    priceSpecification: {
      '@type': 'PriceSpecification',
      minPrice: price,
      priceCurrency: 'COP',
    },
    priceCurrency: 'COP',
    url: `${WEB_PAGE_URL}#precios`,
    itemOffered: { '@type': 'Service', name, description },
  });

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Diseño y desarrollo de páginas web en Montería',
    description:
      'Páginas web para negocios, sitios completos, tiendas en línea, presencia digital en Google Maps y mantenimiento web.',
    serviceType: 'Desarrollo web',
    areaServed: { '@type': 'City', name: CONTACT.city },
    provider: { '@id': `${SITE_URL}/#localbusiness` },
    url: WEB_PAGE_URL,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Paquetes de desarrollo web',
      itemListElement: [
        ...webPackages.map((item) => offer(item.name, item.summary, item.price)),
        offer(webPresencePack.name, webPresencePack.includes.join('; '), webPresencePack.price),
        offer(
          `${webMaintenance.name} (mensual)`,
          webMaintenance.includes.join('; '),
          webMaintenance.monthlyPrice
        ),
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: webFaq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

import React from 'react';
import { CONTACT, SITE_URL } from '@/data/contact';
import { consoleCombos, consoleFaq, consoleServices, parseCop } from '@/data/consoles';

export default function ConsoleSchema() {
  const pageUrl = `${SITE_URL}/consolas`;

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Mantenimiento de Consolas',
        item: pageUrl,
      },
    ],
  };

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Mantenimiento de Consolas de Videojuegos, Software y Piezas Modulares en Montería',
    description:
      'Limpieza interna, cambio de pasta térmica o metal líquido en PS5, actualización de sistema y cambio de disco duro/SSD o piezas modulares sin soldadura en Montería.',
    serviceType: 'Mantenimiento preventivo de consolas de videojuegos',
    areaServed: {
      '@type': 'City',
      name: CONTACT.city,
    },
    provider: {
      '@id': `${SITE_URL}/#localbusiness`,
    },
    url: pageUrl,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Tarifas de Mantenimiento y Software para Consolas',
      itemListElement: [
        ...consoleServices.map((item) => ({
          '@type': 'Offer',
          price: String(parseCop(item.price)),
          priceCurrency: 'COP',
          availability: 'https://schema.org/InStock',
          url: pageUrl,
          itemOffered: {
            '@type': 'Service',
            name: item.name,
            description: item.summary,
          },
        })),
        ...consoleCombos.map((combo) => ({
          '@type': 'Offer',
          price: String(combo.price),
          priceCurrency: 'COP',
          availability: 'https://schema.org/InStock',
          url: `${pageUrl}#combos`,
          itemOffered: {
            '@type': 'Service',
            name: `Combo ${combo.name}`,
            description: combo.includes.join(' + '),
          },
        })),
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: consoleFaq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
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

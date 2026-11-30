import React from 'react';
import { CONTACT, SITE_URL } from '@/data/contact';
import { SOCIAL_PROFILES } from '@/components/OrganizationSchema';

interface PricedServiceOffer {
  name: string;
  description: string;
  price?: string;
  minPrice?: string;
  unitCode?: 'MON';
}

const PRICED_PLAN_OFFERS: PricedServiceOffer[] = [
  {
    name: 'Plan Gamer & Home Office — Mantenimiento Mensual de PC en Montería',
    description:
      'El Plan Gamer & Home Office cuesta $49.900 COP al mes (o $139.900 COP el trimestre anticipado), cubre 1 equipo (PC Gamer, escritorio o portátil) con mantenimiento remoto mensual, limpieza física cada 4 meses en taller y hasta 2 asistencias remotas al mes en Montería.',
    price: '49900',
    unitCode: 'MON',
  },
  {
    name: 'Plan Micro-Negocio & POS — Mantenimiento Mensual en Montería',
    description:
      'El Plan Micro-Negocio & POS cuesta $89.900 COP al mes (o $249.000 COP el trimestre anticipado), cubre 1 equipo o caja POS más 1 impresora en Montería con mantenimiento remoto mensual, visita física trimestral en sitio y soporte remoto ilimitado.',
    price: '89900',
    unitCode: 'MON',
  },
  {
    name: 'Plan Oficina & Consultorio — Mantenimiento Mensual en Montería',
    description:
      'El Plan Oficina & Consultorio cuesta $149.000 COP al mes (o $420.000 COP el trimestre anticipado), cubre hasta 3 equipos en Montería con mantenimiento remoto mensual, visita física trimestral en sitio, soporte remoto ilimitado y 20% de descuento en repuestos.',
    price: '149000',
    unitCode: 'MON',
  },
  {
    name: 'Plan Comercio & PyME — Mantenimiento Mensual de Equipos y Red en Montería',
    description:
      'El Plan Comercio & PyME cuesta $299.000 COP al mes (o $849.000 COP el trimestre anticipado), cubre hasta 5 equipos más red e impresoras POS en Montería con visita presencial mensual, soporte remoto ilimitado y prioridad menor a 4 horas en fallas críticas.',
    price: '299000',
    unitCode: 'MON',
  },
  {
    name: 'Plan Corporativo a Medida — Soporte Técnico para Empresas y Colegios en Montería',
    description:
      'Plan Corporativo de mantenimiento preventivo y soporte técnico para empresas o colegios con 6 o más equipos en Montería, desde $55.000 COP por equipo al mes.',
    minPrice: '55000',
    unitCode: 'MON',
  },
  {
    name: 'Auditoría Técnica Inicial en Sitio (Abonable a Plan)',
    description:
      'Auditoría Técnica Inicial en sitio en Montería por $39.900 COP para diagnosticar equipos, discos y red. Abonable al 100% a la primera mensualidad al activar cualquier plan empresarial.',
    price: '39900',
  },
  {
    name: 'Monitoreo de Respaldo Automático en la Nube (Add-on)',
    description:
      'Add-on opcional por $25.000 COP al mes por equipo para configurar y verificar semanalmente copias automáticas y cifradas hacia Google Drive, OneDrive o disco externo.',
    price: '25000',
    unitCode: 'MON',
  },
];

function buildPricedOffer({ name, description, price, minPrice, unitCode }: PricedServiceOffer) {
  return {
    '@type': 'Offer',
    priceCurrency: 'COP',
    ...(price ? { price } : {}),
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      priceCurrency: 'COP',
      ...(price ? { price } : { minPrice }),
      ...(unitCode ? { unitCode, billingIncrement: 1 } : {}),
    },
    itemOffered: {
      '@type': 'Service',
      name,
      description,
      areaServed: {
        '@type': 'City',
        name: CONTACT.city,
      },
      provider: {
        '@id': `${SITE_URL}/#localbusiness`,
      },
    },
  };
}

export default function LocalBusinessSchema() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ComputerRepairService'],
    '@id': `${SITE_URL}/#localbusiness`,
    parentOrganization: {
      '@id': `${SITE_URL}/#organization`,
    },
    name: 'Fernando Rhenals - Ensamble de PC Gamer & Servicio Técnico',
    alternateName: 'Fernando - Armado y Reparación de Computadores Montería',
    description:
      'Ingeniero de Sistemas especialista en planes de mantenimiento preventivo mensual desde $49.900 COP, ensamble de PC Gamer, Workstations de alto rendimiento y servicio técnico especializado en Montería, Córdoba.',
    url: SITE_URL,
    hasMap: 'https://share.google/MTkICNETWOdxkKq9o',
    image: `${SITE_URL}/hero-poster.jpg`,
    logo: `${SITE_URL}/logo_new.png`,
    sameAs: [...SOCIAL_PROFILES],
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.address,
      addressLocality: CONTACT.city,
      addressRegion: CONTACT.region,
      addressCountry: 'CO',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: CONTACT.latitude,
      longitude: CONTACT.longitude,
    },
    telephone: CONTACT.phone,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '08:00',
        closes: '14:00',
      },
    ],
    priceRange: '$$',
    serviceArea: 'Montería, Córdoba, Colombia',
    areaServed: [
      {
        '@type': 'City',
        name: 'Montería',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Córdoba',
      },
    ],
    knowsAbout: [
      'Ensamble de PC Gamer',
      'Armado de Computadores a Medida',
      'Workstations de Alto Rendimiento',
      'Hardware Gaming y Componentes',
      'Gestión de Cableado y Flujo de Aire',
      'Optimización Térmica y Repaste',
      'Refrigeración Líquida AIO',
      'Mantenimiento Preventivo de Computadores',
      'Reparación de Laptops y PC de Escritorio',
      'Diagnóstico de Hardware y Software',
      'Recuperación de Datos',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '92',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Catálogo de Servicios y Ensambles',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Ensamble y Armado de PC Gamer & Workstations',
            description:
              'Montaje profesional de computadores personalizados para gaming, streaming, arquitectura y edición de video con gestión de cables y pruebas de estabilidad.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Asesoría y Cotización de Componentes de Hardware',
            description:
              'Guía y selección de componentes equilibrados (CPU, GPU, RAM, Motherboard, Fuente y Chasis) según presupuesto y necesidades.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Mantenimiento Preventivo & Optimización Térmica',
            description:
              'Limpieza profunda por ultrasonido/aire comprimido, cambio de pasta térmica de alta conductividad y thermal pads.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Reparación de PC y Portátiles',
            description: 'Diagnóstico completo y reparación de hardware y software.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Recuperación de Datos',
            description: 'Rescate de información de discos mecánicos dañados y unidades SSD.',
          },
        },
        ...PRICED_PLAN_OFFERS.map(buildPricedOffer),
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}

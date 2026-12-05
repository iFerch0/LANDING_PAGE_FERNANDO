import React from 'react';
import { CONTACT, SITE_URL } from '@/data/contact';
import { SOCIAL_PROFILES } from '@/components/OrganizationSchema';
import {
  auditOffer,
  backupAddOn,
  cheapestPlan,
  copAmount,
  corporatePlan,
  schoolDayOffer,
  maintenancePlans,
} from '@/data/plans';
import { compactServices, getServiceStartingPrice } from '@/data/servicesCompact';
import { parseCop } from '@/data/cop';

interface PricedServiceOffer {
  name: string;
  description: string;
  price?: string;
  minPrice?: string;
  unitCode?: 'MON';
}

/** Reads a published plan by id, so a rename breaks the build instead of the copy. */
const planById = (id: string) => {
  const plan = maintenancePlans.find((candidate) => candidate.id === id);
  if (!plan) {
    throw new Error(`Unknown plan id in structured data: ${id}`);
  }
  return plan;
};

/** Lower-cases the first letter so coverage reads as part of a sentence. */
const lowerFirst = (value: string): string => value.charAt(0).toLowerCase() + value.slice(1);

const gamer = planById('gamer-home-office');
const micro = planById('micro-negocio-pos');
const oficina = planById('oficina-consultorio');
const comercio = planById('comercio-pyme');

/**
 * Every amount here is read from `plans.ts`. The schema cannot advertise a
 * price the page does not, because there is only one price to read.
 */
const PRICED_PLAN_OFFERS: PricedServiceOffer[] = [
  {
    name: `Plan ${gamer.name} — Mantenimiento Mensual de PC en Montería`,
    description: `El Plan ${gamer.name} cuesta ${gamer.price} COP al mes (o ${gamer.quarterly.price} COP el trimestre anticipado) y cubre ${lowerFirst(gamer.coverage)} con mantenimiento remoto mensual, limpieza física cada 4 meses en taller y hasta 2 asistencias remotas al mes en Montería.`,
    price: copAmount(gamer.price),
    unitCode: 'MON',
  },
  {
    name: `Plan ${micro.name} — Mantenimiento Mensual en Montería`,
    description: `El Plan ${micro.name} cuesta ${micro.price} COP al mes (o ${micro.quarterly.price} COP el trimestre anticipado) y cubre ${lowerFirst(micro.coverage)} en Montería, con mantenimiento remoto mensual, visita física trimestral en sitio y soporte remoto ilimitado.`,
    price: copAmount(micro.price),
    unitCode: 'MON',
  },
  {
    name: `Plan ${oficina.name} — Mantenimiento Mensual en Montería`,
    description: `El Plan ${oficina.name} cuesta ${oficina.price} COP al mes (o ${oficina.quarterly.price} COP el trimestre anticipado) y cubre ${lowerFirst(oficina.coverage)} en Montería, con mantenimiento remoto mensual, visita física trimestral en sitio, soporte remoto ilimitado y 20% de descuento en repuestos.`,
    price: copAmount(oficina.price),
    unitCode: 'MON',
  },
  {
    name: `Plan ${comercio.name} — Mantenimiento Mensual de Equipos y Red en Montería`,
    description: `El Plan ${comercio.name} cuesta ${comercio.price} COP al mes (o ${comercio.quarterly.price} COP el trimestre anticipado) y cubre ${lowerFirst(comercio.coverage)} en Montería, con visita presencial mensual, soporte remoto ilimitado y prioridad menor a 4 horas en fallas críticas.`,
    price: copAmount(comercio.price),
    unitCode: 'MON',
  },
  {
    name: 'Plan Corporativo a Medida — Soporte Técnico para Empresas y Colegios en Montería',
    description: `Plan Corporativo de mantenimiento preventivo y soporte técnico para empresas o colegios con ${corporatePlan.minEquipos} o más equipos en Montería, desde ${corporatePlan.floorPerEquipo} COP por equipo al mes.`,
    minPrice: copAmount(corporatePlan.floorPerEquipo),
    unitCode: 'MON',
  },
  {
    name: 'Jornada de Mantenimiento para Salas de Sistemas de Colegios en Montería',
    description: schoolDayOffer.text,
    price: copAmount(schoolDayOffer.pricePerEquipo),
  },
  {
    name: 'Auditoría Técnica Inicial en Sitio (Abonable a Plan)',
    description: auditOffer.text,
    price: copAmount(auditOffer.price),
  },
  {
    name: 'Monitoreo de Respaldo Automático en la Nube (Add-on)',
    description: backupAddOn.text,
    price: copAmount(backupAddOn.price),
    unitCode: 'MON',
  },
];

/** One-off PC services with published prices, quoted as "desde" (minPrice). */
const PRICED_PC_OFFERS: PricedServiceOffer[] = compactServices.flatMap((service) => {
  const from = getServiceStartingPrice(service);
  if (!from) {
    return [];
  }
  return [
    {
      name: `${service.title} en Montería`,
      description: `${service.description} Desde ${from} COP.${service.priceNote ? ` ${service.priceNote}` : ''}`,
      minPrice: String(parseCop(from)),
    },
  ];
});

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
    description: `Ingeniero de Sistemas especialista en planes de mantenimiento preventivo mensual desde ${cheapestPlan.price} COP, ensamble de PC Gamer, Workstations de alto rendimiento y servicio técnico especializado en Montería, Córdoba.`,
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
        closes: '12:00',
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
            name: 'Reparación de PC y Portátiles',
            description: 'Diagnóstico completo y reparación de hardware y software.',
          },
        },
        ...PRICED_PC_OFFERS.map(buildPricedOffer),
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

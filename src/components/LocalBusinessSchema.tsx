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
import { CONSOLE_STARTING_PRICE, CONSOLE_PAGE_PATH } from '@/data/consoles';
import { WEB_PAGE_URL, WEB_STARTING_PRICE } from '@/data/webServices';
import { EMPRESAS_PAGE_URL, SCHOOLS_PAGE_URL } from '@/data/plans';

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
export const PRICED_PLAN_OFFERS: PricedServiceOffer[] = [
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

export function buildPricedOffer({
  name,
  description,
  price,
  minPrice,
  unitCode,
}: PricedServiceOffer) {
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
    // ComputerRepairService is not a schema.org type; ProfessionalService is the
    // LocalBusiness subtype for service businesses.
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#localbusiness`,
    parentOrganization: {
      '@id': `${SITE_URL}/#organization`,
    },
    name: 'Fernando Rhenals - Ensamble de PC Gamer & Servicio Técnico',
    alternateName: ['FerchoTécnico', 'Fernando Rhenals'],
    description: `Ingeniero de Sistemas en Montería, Córdoba: reparación y mantenimiento de computadores, ensamble de PC Gamer, mantenimiento de consolas PS5, PS4, Xbox y Nintendo Switch desde ${CONSOLE_STARTING_PRICE} COP, planes de soporte para empresas y colegios desde ${cheapestPlan.price} COP al mes y desarrollo de páginas web desde ${WEB_STARTING_PRICE} COP.`,
    url: SITE_URL,
    hasMap: 'https://share.google/MTkICNETWOdxkKq9o',
    // A real photo of Fernando, not an illustration.
    image: `${SITE_URL}/img/hero/fernando.webp`,
    logo: `${SITE_URL}/logo-512.png`,
    sameAs: [...SOCIAL_PROFILES],
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.address,
      addressLocality: CONTACT.city,
      postalCode: CONTACT.postalCode,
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
      'Mantenimiento de Consolas de Videojuegos',
      'Mantenimiento de PlayStation 5 y PlayStation 4',
      'Mantenimiento de Xbox Series X|S y Xbox One',
      'Mantenimiento de Nintendo Switch y cambio de joystick de Joy-Con',
      'Metal Líquido y Pasta Térmica en Consolas',
      'Soporte Técnico para Empresas',
      'Mantenimiento de Salas de Sistemas de Colegios',
      'Redes y Soporte Informático para Pymes',
      'Desarrollo Web',
      'Diseño de Páginas Web para Negocios',
      'Tiendas en Línea',
      'Next.js y React',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de FerchoTécnico en Montería',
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
        // The other business lines: their priced catalogs live on their own pages.
        ...[
          {
            name: 'Mantenimiento de Consolas PS5, PS4, Xbox y Nintendo Switch en Montería',
            description: `Limpieza interna, pasta térmica o metal líquido en PS5, cambio a SSD y piezas modulares sin soldadura, desde ${CONSOLE_STARTING_PRICE} COP.`,
            url: `${SITE_URL}${CONSOLE_PAGE_PATH}`,
          },
          {
            name: 'Soporte Técnico y Mantenimiento de Computadores para Empresas en Montería',
            description: `Planes mensuales con visitas programadas y soporte remoto desde ${cheapestPlan.price} COP al mes.`,
            url: EMPRESAS_PAGE_URL,
          },
          {
            name: 'Mantenimiento de Salas de Sistemas para Colegios en Montería',
            description:
              'Jornada de mantenimiento preventivo por equipo con informe para la rectoría.',
            url: SCHOOLS_PAGE_URL,
          },
          {
            name: 'Desarrollo de Páginas Web para Negocios',
            description: `Páginas web, sitios completos y tiendas en línea con precio fijo desde ${WEB_STARTING_PRICE} COP.`,
            url: WEB_PAGE_URL,
          },
        ].map(({ name, description, url }) => ({
          '@type': 'Offer',
          url,
          itemOffered: {
            '@type': 'Service',
            name,
            description,
            url,
            provider: { '@id': `${SITE_URL}/#localbusiness` },
          },
        })),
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

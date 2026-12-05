import React from 'react';
import { ShieldCheckIcon } from './Icons';
import ServiceTeaser from './ServiceTeaser';
import { EMPRESAS_PAGE_PATH, cheapestBusinessPlan, homePlan, schoolDayOffer } from '@/data/plans';

/** Home-page strip for /empresas: plans, corporate offer and school days. */
const EmpresasTeaser: React.FC = () => (
  <ServiceTeaser
    id="planes"
    icon={<ShieldCheckIcon size={26} />}
    eyebrow="Planes de mantenimiento"
    title={`Planes para negocios, oficinas y colegios desde ${cheapestBusinessPlan.price}/mes`}
    description="Visitas programadas, soporte por WhatsApp y un precio fijo al mes. También hay un plan para su casa."
    items={[
      { label: 'Negocios y oficinas desde', value: `${cheapestBusinessPlan.price}/mes` },
      { label: `${homePlan.name}`, value: `${homePlan.price}/mes` },
      { label: 'Jornada para colegios', value: `${schoolDayOffer.pricePerEquipo} por equipo` },
    ]}
    href={EMPRESAS_PAGE_PATH}
    ctaLabel="Ver planes →"
    tone="base"
  />
);

export default EmpresasTeaser;

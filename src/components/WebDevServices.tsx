import React from 'react';
import { CodeIcon } from './Icons';
import ServiceTeaser from './ServiceTeaser';
import { formatCop } from '@/data/cop';
import { WEB_PAGE_PATH, WEB_STARTING_PRICE, webPackages } from '@/data/webServices';

/** Home-page strip for /desarrollo-web. */
const WebDevServices: React.FC = () => (
  <ServiceTeaser
    id="desarrollo-web"
    icon={<CodeIcon size={26} />}
    eyebrow="¿Tiene un negocio?"
    title={`También hago páginas web, desde ${WEB_STARTING_PRICE}`}
    description="Páginas rápidas en celular, con WhatsApp y Google Maps. Le muestro un boceto gratis antes de pagar."
    items={webPackages.map((item) => ({ label: item.name, value: formatCop(item.price) }))}
    href={WEB_PAGE_PATH}
    ctaLabel="Ver paquetes y precios →"
    tone="alt"
  />
);

export default WebDevServices;

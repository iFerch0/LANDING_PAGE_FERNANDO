import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/ogImage';
import { compactServices, getServiceStartingPrice } from '@/data/servicesCompact';

const maintenance = compactServices.find((service) => service.title === 'Mantenimiento Preventivo');

// The root image is inherited by every route that does not ship its own.
export const alt = 'Técnico de computadores en Montería — FerchoTécnico';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Servicio técnico · Montería, Córdoba',
    title: 'Técnico de computadores',
    accent: 'en Montería',
    price: maintenance
      ? { label: 'Mantenimiento desde', amount: getServiceStartingPrice(maintenance) ?? '' }
      : undefined,
    facts: ['Diagnóstico en taller', 'Cambio a SSD', 'Garantía'],
  });
}

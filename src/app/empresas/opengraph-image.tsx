import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/ogImage';
import { cheapestBusinessPlan } from '@/data/plans';

export const alt = 'Planes de mantenimiento de computadores para empresas y colegios en Montería';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Soporte técnico · Empresas y colegios',
    title: 'Mantenimiento de PC',
    accent: 'para su empresa',
    price: { label: 'Planes desde', amount: cheapestBusinessPlan.price, suffix: '/mes' },
    facts: ['Visitas programadas', 'Soporte por WhatsApp', 'Montería'],
  });
}

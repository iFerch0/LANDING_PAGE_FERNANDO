import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/ogImage';
import { schoolDayOffer } from '@/data/plans';

export const alt = 'Mantenimiento de salas de sistemas para colegios en Montería';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Colegios · Montería',
    title: 'Mantenimiento de',
    accent: 'salas de sistemas',
    price: { label: 'Por equipo', amount: schoolDayOffer.pricePerEquipo },
    facts: ['Informe por equipo', 'Vacaciones de junio o diciembre'],
  });
}

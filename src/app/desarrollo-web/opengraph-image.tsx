import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/ogImage';
import { WEB_STARTING_PRICE } from '@/data/webServices';

export const alt = 'Desarrollo de páginas web para negocios en Montería — FerchoTécnico';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Desarrollo web · Montería',
    title: 'Páginas web',
    accent: 'para su negocio',
    price: { label: 'Desde', amount: WEB_STARTING_PRICE },
    facts: ['Precio fijo', 'Dominio a su nombre', 'WhatsApp y Google Maps'],
  });
}

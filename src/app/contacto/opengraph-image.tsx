import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/ogImage';
import { CONTACT } from '@/data/contact';

export const alt = 'Contacto de FerchoTécnico en Montería: WhatsApp, teléfono y ubicación';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Contacto · Montería',
    title: 'Escríbame por WhatsApp',
    accent: CONTACT.phoneDisplay,
    facts: ['Lunes a sábado', CONTACT.addressFull],
  });
}

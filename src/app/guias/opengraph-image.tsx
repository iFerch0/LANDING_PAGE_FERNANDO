import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/ogImage';

export const alt = 'Guías de FerchoTécnico: consolas, colegios y páginas web';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Guías',
    title: 'Respuestas antes',
    accent: 'de contratar',
    facts: ['Consolas', 'Colegios', 'Páginas web'],
  });
}

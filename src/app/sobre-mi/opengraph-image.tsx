import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/ogImage';

export const alt = 'Fernando Rhenals, Ingeniero de Sistemas en Montería';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Sobre mí',
    title: 'Fernando Rhenals',
    accent: 'Ingeniero de Sistemas',
    facts: ['Computadores', 'Consolas', 'Páginas web'],
  });
}

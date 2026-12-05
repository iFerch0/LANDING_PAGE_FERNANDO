import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/ogImage';
import { CONSOLE_STARTING_PRICE } from '@/data/consoles';

export const alt = 'Mantenimiento de consolas PS5, PS4, Xbox y Switch en Montería — FerchoTécnico';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: 'Mantenimiento de consolas · Montería',
    title: 'PS5, PS4, Xbox',
    accent: 'y Nintendo Switch',
    price: { label: 'Desde', amount: CONSOLE_STARTING_PRICE },
    facts: ['Metal líquido en PS5', 'Fotos antes y después', 'Garantía 30 días'],
  });
}

import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/ogImage';
import { CONSOLE_MODEL_SLUGS, getConsoleModel, startingPriceFor } from '@/data/consoleModels';

export const alt = 'Mantenimiento de consolas en Montería — FerchoTécnico';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return CONSOLE_MODEL_SLUGS.map((modelo) => ({ modelo }));
}

export default async function Image({ params }: { params: Promise<{ modelo: string }> }) {
  const model = getConsoleModel((await params).modelo);
  return renderOgImage({
    eyebrow: 'Mantenimiento de consolas',
    title: model?.fullName ?? 'Consolas',
    accent: 'en Montería',
    price: model ? { label: 'Desde', amount: startingPriceFor(model.family) } : undefined,
    facts: ['Fotos antes y después', 'Garantía 30 días', 'Recogida a domicilio'],
  });
}

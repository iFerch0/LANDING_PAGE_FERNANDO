import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/ogImage';
import { TOPIC_LABELS, getGuide, guides } from '@/data/guides';

export const alt = 'Guía de FerchoTécnico';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getGuide((await params).slug);
  return renderOgImage({
    eyebrow: `Guía · ${guide ? TOPIC_LABELS[guide.topic] : 'FerchoTécnico'}`,
    title: guide?.metaTitle ?? 'Guías',
  });
}

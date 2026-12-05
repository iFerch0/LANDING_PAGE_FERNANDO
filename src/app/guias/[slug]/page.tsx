import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import GuidePage from '@/components/GuidePage';
import { getGuide, guidePath, guides } from '@/data/guides';
import { pageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) {
    return {};
  }
  return pageMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: guidePath(guide),
    type: 'article',
    publishedTime: guide.datePublished,
    modifiedTime: guide.dateModified,
  });
}

export default async function GuideRoute({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) {
    notFound();
  }
  return (
    <>
      <Navbar />
      <main>
        <GuidePage guide={guide} />
      </main>
    </>
  );
}

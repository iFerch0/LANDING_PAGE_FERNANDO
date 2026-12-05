import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import GuidesIndex from '@/components/GuidesIndex';
import { GUIDES_PATH } from '@/data/guides';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Guías de Consolas, Computadores y Páginas Web',
  description:
    'Guías cortas con precios reales de Montería: mantenimiento de consolas, salas de sistemas de colegios y cuánto cuesta una página web.',
  path: GUIDES_PATH,
});

export default function GuiasPage() {
  return (
    <>
      <Navbar />
      <main>
        <GuidesIndex />
      </main>
    </>
  );
}

import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import WebDevPage from '@/components/WebDevPage';
import WebDevSchema from '@/components/WebDevSchema';
import { WEB_PAGE_PATH, WEB_STARTING_PRICE } from '@/data/webServices';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: `Diseño de Páginas Web en Montería desde ${WEB_STARTING_PRICE}`,
  description:
    'Páginas web para negocios de Montería: rápidas en celular, con WhatsApp, Google Maps y dominio a su nombre. Precio fijo, tienda en línea y mantenimiento.',
  path: WEB_PAGE_PATH,
});

export default function DesarrolloWebPage() {
  return (
    <>
      <Navbar />
      <WebDevSchema />
      <main>
        <WebDevPage />
      </main>
    </>
  );
}

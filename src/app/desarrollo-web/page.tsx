import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import WebDevPage from '@/components/WebDevPage';
import WebDevSchema from '@/components/WebDevSchema';
import { WEB_PAGE_URL, WEB_STARTING_PRICE } from '@/data/webServices';

export const metadata: Metadata = {
  // Layout template appends "| FerchoTécnico".
  title: `Páginas Web en Montería desde ${WEB_STARTING_PRICE}`,
  description:
    'Páginas web para negocios de Montería: rápidas en celular, con WhatsApp, Google Maps y dominio a su nombre. Precio fijo, tienda en línea y mantenimiento web.',
  alternates: {
    canonical: WEB_PAGE_URL,
  },
  openGraph: {
    title: `Páginas Web en Montería desde ${WEB_STARTING_PRICE} | FerchoTécnico`,
    description:
      'Página para su negocio, sitio completo o tienda en línea, con precio fijo y el dominio a su nombre.',
    url: WEB_PAGE_URL,
    type: 'website',
  },
};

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

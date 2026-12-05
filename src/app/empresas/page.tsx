import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import EmpresasGallery from '@/components/EmpresasGallery';
import EmpresasHero from '@/components/EmpresasHero';
import MaintenancePlans from '@/components/MaintenancePlans';
import { SITE_URL } from '@/data/contact';
import { EMPRESAS_PAGE_URL, cheapestBusinessPlan } from '@/data/plans';

export const metadata: Metadata = {
  // Layout template appends "| FerchoTécnico".
  title: `Mantenimiento de PC para Empresas en Montería desde ${cheapestBusinessPlan.price}`,
  description: `Planes de mantenimiento de computadores para negocios, oficinas y colegios en Montería desde ${cheapestBusinessPlan.price}/mes: visitas programadas, soporte por WhatsApp y jornadas para salas de sistemas.`,
  alternates: { canonical: EMPRESAS_PAGE_URL },
  openGraph: {
    title: `Mantenimiento de PC para Empresas y Colegios en Montería | FerchoTécnico`,
    description: `Planes mensuales desde ${cheapestBusinessPlan.price}, auditoría abonable y jornadas para colegios en Montería.`,
    url: EMPRESAS_PAGE_URL,
    type: 'website',
  },
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Empresas y colegios', item: EMPRESAS_PAGE_URL },
  ],
};

export default function EmpresasPage() {
  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <main>
        <EmpresasHero />
        <EmpresasGallery />
        {/* Plans, corporate offer, school day, conditions and FAQ (with its FAQPage schema) */}
        <MaintenancePlans />
      </main>
    </>
  );
}

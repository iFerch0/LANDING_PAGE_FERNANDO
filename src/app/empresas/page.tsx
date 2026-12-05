import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import EmpresasGallery from '@/components/EmpresasGallery';
import EmpresasHero from '@/components/EmpresasHero';
import EmpresasSchema from '@/components/EmpresasSchema';
import MaintenancePlans from '@/components/MaintenancePlans';
import { pageMetadata } from '@/lib/seo';
import { EMPRESAS_PAGE_PATH, cheapestBusinessPlan } from '@/data/plans';

export const metadata: Metadata = pageMetadata({
  title: 'Mantenimiento de PC para Empresas en Montería',
  description: `Planes de mantenimiento de computadores para empresas y colegios en Montería desde ${cheapestBusinessPlan.price}/mes: visitas programadas y soporte por WhatsApp.`,
  path: EMPRESAS_PAGE_PATH,
});

export default function EmpresasPage() {
  return (
    <>
      <Navbar />
      <EmpresasSchema />
      <main>
        <EmpresasHero />
        <EmpresasGallery />
        {/* Plans, corporate offer, school day, conditions and FAQ (with its FAQPage schema) */}
        <MaintenancePlans />
      </main>
    </>
  );
}

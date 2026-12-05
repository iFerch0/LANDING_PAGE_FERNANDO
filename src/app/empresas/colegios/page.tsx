import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import SchoolsPage from '@/components/SchoolsPage';
import { SCHOOLS_PAGE_PATH, schoolDayOffer } from '@/data/plans';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Mantenimiento de Salas de Sistemas en Montería',
  description: `Jornada de mantenimiento para la sala de sistemas de su colegio en Montería: ${schoolDayOffer.pricePerEquipo} por equipo, informe para la rectoría y cotización formal.`,
  path: SCHOOLS_PAGE_PATH,
});

export default function ColegiosPage() {
  return (
    <>
      <Navbar />
      <main>
        <SchoolsPage />
      </main>
    </>
  );
}

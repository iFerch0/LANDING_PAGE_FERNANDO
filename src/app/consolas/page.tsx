import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import ConsoleSchema from '@/components/ConsoleSchema';
import ConsoleService from '@/components/ConsoleService';
import { pageMetadata } from '@/lib/seo';
import { CONSOLE_STARTING_PRICE } from '@/data/consoles';

export const metadata: Metadata = pageMetadata({
  title: `Mantenimiento de Consolas en Montería desde ${CONSOLE_STARTING_PRICE}`,
  description:
    'Mantenimiento de PS5, PS4, Xbox y Nintendo Switch en Montería: limpieza interna, metal líquido en PS5, cambio a SSD y garantía de 30 días.',
  path: '/consolas',
});

export default function ConsolasPage() {
  return (
    <>
      <Navbar />
      <ConsoleSchema />
      <main>
        <ConsoleService />
      </main>
    </>
  );
}

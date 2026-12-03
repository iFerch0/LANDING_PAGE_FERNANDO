import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import ConsoleSchema from '@/components/ConsoleSchema';
import ConsoleService from '@/components/ConsoleService';
import { SITE_URL } from '@/data/contact';
import { CONSOLE_STARTING_PRICE } from '@/data/consoles';

const url = `${SITE_URL}/consolas`;

export const metadata: Metadata = {
  // Layout template appends "| FerchoTécnico".
  title: `Mantenimiento de Consolas PS4, PS5, Xbox y Switch en Montería desde ${CONSOLE_STARTING_PRICE}`,
  description:
    'Mantenimiento preventivo interno, metal líquido en PS5, cambio a SSD, piezas sin soldadura y combos con ahorro en Montería. Garantía de 30 días.',
  alternates: {
    canonical: url,
  },
  openGraph: {
    title: `Mantenimiento de Consolas en Montería desde ${CONSOLE_STARTING_PRICE} | FerchoTécnico`,
    description:
      'Limpieza profunda, pasta térmica o metal líquido en PS5, cambio a SSD y combos con ahorro en Montería.',
    url,
    type: 'website',
  },
};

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

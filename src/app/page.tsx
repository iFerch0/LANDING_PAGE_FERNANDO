import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PcPortfolioSlider from '@/components/PcPortfolioSlider';
import ServicesGrid from '@/components/ServicesGrid';
import EmpresasTeaser from '@/components/EmpresasTeaser';
import WebDevServices from '@/components/WebDevServices';
import Testimonials from '@/components/Testimonials';
import AboutFernando from '@/components/AboutFernando';
import ContactForm from '@/components/ContactForm';
import { Metadata } from 'next';
import { compactServices, getServiceStartingPrice } from '@/data/servicesCompact';

const maintenance = compactServices.find((service) => service.title === 'Mantenimiento Preventivo');
const maintenanceFrom = (maintenance && getServiceStartingPrice(maintenance)) ?? '$69.900';

export const metadata: Metadata = {
  // The layout's title template appends "| FerchoTécnico".
  title: `Técnico de Computadores en Montería desde ${maintenanceFrom}`,
  description: `Reparación y mantenimiento de computadores y portátiles en Montería desde ${maintenanceFrom}. Diagnóstico en taller sin costo, formateo, cambio a SSD y garantía.`,
  alternates: {
    canonical: 'https://www.ferchotecnico.com',
  },
  openGraph: {
    title: `Técnico de Computadores en Montería desde ${maintenanceFrom} | FerchoTécnico`,
    description: `Reparación, mantenimiento, formateo y cambio a SSD en Montería desde ${maintenanceFrom}. Diagnóstico en taller sin costo y garantía.`,
    url: 'https://www.ferchotecnico.com',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* Repairs first, in the same order as the Servicios menu */}
        <ServicesGrid />
        <PcPortfolioSlider />
        <Testimonials />
        <EmpresasTeaser />
        <WebDevServices />
        <AboutFernando />
        <ContactForm />
      </main>
    </>
  );
}

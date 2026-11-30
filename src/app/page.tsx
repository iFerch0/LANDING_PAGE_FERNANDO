import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PcPortfolioSlider from '@/components/PcPortfolioSlider';
import ServicesGrid from '@/components/ServicesGrid';
import MaintenancePlans from '@/components/MaintenancePlans';
import WebDevServices from '@/components/WebDevServices';
import Testimonials from '@/components/Testimonials';
import AboutFernando from '@/components/AboutFernando';
import ContactForm from '@/components/ContactForm';
import { Metadata } from 'next';

export const metadata: Metadata = {
  // The layout's title template appends "| FerchoTécnico".
  title: 'Planes de Mantenimiento PC en Montería desde $49.900/mes',
  description:
    'Planes de mantenimiento preventivo desde $49.900 COP/mes para hogares, oficinas y comercios en Montería. Soporte técnico, PC Gamer y auditoría en sitio.',
  alternates: {
    canonical: 'https://www.ferchotecnico.com',
  },
  openGraph: {
    title: 'Planes de Mantenimiento PC desde $49.900/mes en Montería | FerchoTécnico',
    description:
      'Mantenimiento preventivo mensual para computadores en Montería desde $49.900 COP/mes. Cuatro planes, auditoría en sitio y soporte remoto.',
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
        <PcPortfolioSlider />
        <ServicesGrid />
        <MaintenancePlans />
        <WebDevServices />
        <Testimonials />
        <AboutFernando />
        <ContactForm />
      </main>
    </>
  );
}

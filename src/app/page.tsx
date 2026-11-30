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
  title: 'Planes de Mantenimiento PC desde $49.900/mes y Servicio Técnico en Montería',
  description:
    'Planes de mantenimiento preventivo mensual desde $49.900 COP/mes para gamers, oficinas y PyMEs en Montería. Auditoría inicial en sitio por $39.900 abonable al plan, ensamble de PC Gamer y reparación.',
  alternates: {
    canonical: 'https://www.ferchotecnico.com',
  },
  openGraph: {
    title: 'Planes de Mantenimiento PC desde $49.900/mes en Montería | FerchoTécnico',
    description:
      'Mantenimiento preventivo mensual para computadores, oficinas y comercios en Montería desde $49.900 COP/mes. Ensamble de PC Gamer, soporte remoto y auditoría técnica inicial.',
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

import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import AboutPage from '@/components/AboutPage';
import { SITE_URL } from '@/data/contact';

const url = `${SITE_URL}/sobre-mi`;

export const metadata: Metadata = {
  // Layout template appends "| FerchoTécnico".
  title: 'Sobre mí: Fernando Rhenals, Ingeniero de Sistemas en Montería',
  description:
    'Ingeniero de Sistemas con más de 10 años reparando, manteniendo y armando computadores y consolas en Montería. Trabajo solo, con precio antes de empezar y garantía.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Sobre mí: Fernando Rhenals, Ingeniero de Sistemas | FerchoTécnico',
    description: 'Más de 10 años arreglando computadores y consolas en Montería.',
    url,
    type: 'profile',
  },
};

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Sobre mí', item: url },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url,
    name: 'Sobre mí',
    about: { '@id': `${SITE_URL}/#localbusiness` },
  },
];

export default function SobreMiPage() {
  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main>
        <AboutPage />
      </main>
    </>
  );
}

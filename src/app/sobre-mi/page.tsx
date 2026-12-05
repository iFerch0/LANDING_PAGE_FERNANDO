import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import AboutPage from '@/components/AboutPage';
import { SITE_URL } from '@/data/contact';
import { pageMetadata } from '@/lib/seo';

const url = `${SITE_URL}/sobre-mi`;

export const metadata: Metadata = pageMetadata({
  title: 'Fernando Rhenals, Ingeniero de Sistemas en Montería',
  description:
    'Ingeniero de Sistemas con más de 10 años reparando computadores y consolas en Montería, y desarrollando páginas web. Precio antes de empezar y garantía.',
  path: '/sobre-mi',
  type: 'profile',
});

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

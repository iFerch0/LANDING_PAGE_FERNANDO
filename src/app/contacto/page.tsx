import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import ContactPage from '@/components/ContactPage';
import ContactForm from '@/components/ContactForm';
import { CONTACT, SITE_URL } from '@/data/contact';

const url = `${SITE_URL}/contacto`;

export const metadata: Metadata = {
  // Layout template appends "| FerchoTécnico".
  title: 'Contacto: Técnico de Computadores en Montería',
  description: `WhatsApp y teléfono ${CONTACT.phoneDisplay}, taller en ${CONTACT.addressFull}. Horario de lunes a sábado. Escríbame y le respondo yo mismo.`,
  alternates: { canonical: url },
  openGraph: {
    title: 'Contacto: Técnico de Computadores en Montería | FerchoTécnico',
    description: `WhatsApp ${CONTACT.phoneDisplay} · Taller en Montería.`,
    url,
    type: 'website',
  },
};

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Contacto', item: url },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url,
    name: 'Contacto',
    about: { '@id': `${SITE_URL}/#localbusiness` },
  },
];

export default function ContactoPage() {
  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main>
        <ContactPage />
        <ContactForm />
      </main>
    </>
  );
}

import { SITE_URL } from '@/data/contact';

export const SOCIAL_PROFILES = [
  'https://www.facebook.com/iFernandoR/',
  'https://www.instagram.com/iFerch0/',
  'https://www.linkedin.com/in/iFerch0/',
  'https://share.google/MTkICNETWOdxkKq9o',
] as const;

export default function OrganizationSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Fernando Rhenals - Ensamble de PC & Servicio Técnico',
    alternateName: 'Fernando Rhenals',
    url: SITE_URL,
    logo: `${SITE_URL}/logo_new.png`,
    sameAs: [...SOCIAL_PROFILES],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

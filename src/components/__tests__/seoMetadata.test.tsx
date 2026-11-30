import fs from 'node:fs';
import path from 'node:path';
import { render } from '@testing-library/react';
import LocalBusinessSchema from '../LocalBusinessSchema';
import OrganizationSchema, { SOCIAL_PROFILES } from '../OrganizationSchema';
import { metadata as homeMetadata } from '@/app/page';
import { SITE_URL } from '@/data/contact';

function parseJsonLd(container: HTMLElement) {
  const script = container.querySelector('script[type="application/ld+json"]');
  expect(script).not.toBeNull();
  return JSON.parse(script!.textContent ?? '{}');
}

describe('SEO schemas and home metadata', () => {
  it('links OrganizationSchema with @id and verified social profiles', () => {
    const { container } = render(<OrganizationSchema />);
    const data = parseJsonLd(container);

    expect(data['@id']).toBe(`${SITE_URL}/#organization`);
    expect(data.sameAs).toEqual([...SOCIAL_PROFILES]);
    expect(data.sameAs).toContain('https://share.google/MTkICNETWOdxkKq9o');
    expect(data.sameAs.length).toBeGreaterThanOrEqual(4);
  });

  it('publishes all maintenance plans, audit, and backup add-on with numeric COP pricing in LocalBusinessSchema', () => {
    const { container } = render(<LocalBusinessSchema />);
    const data = parseJsonLd(container);

    expect(data['@id']).toBe(`${SITE_URL}/#localbusiness`);
    expect(data.parentOrganization).toEqual({ '@id': `${SITE_URL}/#organization` });
    expect(data.hasMap).toBe('https://share.google/MTkICNETWOdxkKq9o');

    const offers = data.hasOfferCatalog.itemListElement;
    const pricedOffers = offers.filter(
      (offer: { priceSpecification?: { price?: string; minPrice?: string } }) =>
        offer.priceSpecification?.price || offer.priceSpecification?.minPrice,
    );

    expect(pricedOffers).toHaveLength(7);

    const prices = pricedOffers.map(
      (o: { priceSpecification: { price?: string; minPrice?: string } }) =>
        o.priceSpecification.price ?? o.priceSpecification.minPrice,
    );
    expect(prices).toEqual(['49900', '89900', '149000', '299000', '55000', '39900', '25000']);

    for (const offer of pricedOffers) {
      expect(offer.priceCurrency).toBe('COP');
      expect(offer.priceSpecification.priceCurrency).toBe('COP');
      expect(offer.itemOffered.provider).toEqual({ '@id': `${SITE_URL}/#localbusiness` });
    }
  });

  it('updates HomePage metadata to advertise monthly plans from $49.900 without stale free diagnosis copy', () => {
    expect(String(homeMetadata.title)).toContain('$49.900/mes');
    expect(homeMetadata.description).toContain('$49.900');
    expect(homeMetadata.description).not.toMatch(/diagnóstico gratuito/i);
  });

  it('keeps Next.js static assets, images, and fonts crawlable in robots.txt', () => {
    const robotsSource = fs.readFileSync(
      path.join(process.cwd(), 'src/app/robots.txt/route.ts'),
      'utf8',
    );
    expect(robotsSource).not.toContain('Disallow: /_next/static/');
    expect(robotsSource).not.toContain('Disallow: /_next/image/');
    expect(robotsSource).not.toContain('Disallow: /*.woff');
    expect(robotsSource).toContain('Disallow: /api/');
    expect(robotsSource).toContain('sitemap.xml');
  });
});

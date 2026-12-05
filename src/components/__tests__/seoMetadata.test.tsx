import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import LocalBusinessSchema from '../LocalBusinessSchema';
import OrganizationSchema, { SOCIAL_PROFILES } from '../OrganizationSchema';
import MaintenanceFaq from '../MaintenanceFaq';
import { metadata as homeMetadata } from '@/app/page';
import { metadata as empresasMetadata } from '@/app/empresas/page';
import sitemap from '@/app/sitemap';
import { buildLlmsTxt } from '@/data/llmsTxt';
import { maintenanceFaq } from '@/data/faq';
import { compactServices, getServiceStartingPrice } from '@/data/servicesCompact';
import {
  BACKUP_PRICE,
  FEES,
  auditOffer,
  backupAddOn,
  cheapestPlan,
  cheapestBusinessPlan,
  EMPRESAS_PAGE_URL,
  copAmount,
  corporatePlan,
  schoolDayOffer,
  maintenancePlans,
  planConditions,
  priciestPlan,
} from '@/data/plans';
import { SITE_URL } from '@/data/contact';

interface JsonLdOffer {
  price?: string;
  priceCurrency?: string;
  priceSpecification: { price?: string; minPrice?: string; priceCurrency: string };
  itemOffered: {
    name: string;
    description: string;
    provider: { '@id': string };
  };
}

function parseJsonLd(container: HTMLElement) {
  const script = container.querySelector('script[type="application/ld+json"]');
  expect(script).not.toBeNull();
  return JSON.parse(script!.textContent ?? '{}');
}

function getOffers(): { data: Record<string, unknown>; offers: JsonLdOffer[] } {
  const { container } = render(<LocalBusinessSchema />);
  const data = parseJsonLd(container);
  return { data, offers: data.hasOfferCatalog.itemListElement as JsonLdOffer[] };
}

describe('SEO schemas and metadata', () => {
  it('links OrganizationSchema with @id and verified social profiles', () => {
    const { container } = render(<OrganizationSchema />);
    const data = parseJsonLd(container);

    expect(data['@id']).toBe(`${SITE_URL}/#organization`);
    expect(data.sameAs).toEqual([...SOCIAL_PROFILES]);
    expect(data.sameAs).toContain('https://share.google/MTkICNETWOdxkKq9o');
    expect(data.sameAs.length).toBeGreaterThanOrEqual(4);
  });

  it('declares exactly the priced offers: PC services, plans in order, audit and add-on last', () => {
    const { data, offers } = getOffers();

    expect(data['@id']).toBe(`${SITE_URL}/#localbusiness`);
    expect(data.parentOrganization).toEqual({ '@id': `${SITE_URL}/#organization` });
    expect(data.hasMap).toBe('https://share.google/MTkICNETWOdxkKq9o');

    const priced = offers.filter(
      (offer) => offer.priceSpecification?.price || offer.priceSpecification?.minPrice
    );
    const prices = priced.map(
      (offer) => offer.priceSpecification.price ?? offer.priceSpecification.minPrice
    );

    expect(prices).toEqual([
      ...compactServices.flatMap((service) => {
        const from = getServiceStartingPrice(service);
        return from ? [copAmount(from)] : [];
      }),
      ...maintenancePlans.map((plan) => copAmount(plan.price)),
      copAmount(corporatePlan.floorPerEquipo),
      copAmount(schoolDayOffer.pricePerEquipo),
      copAmount(auditOffer.price),
      copAmount(backupAddOn.price),
    ]);

    for (const offer of priced) {
      expect(offer.priceCurrency).toBe('COP');
      expect(offer.priceSpecification.priceCurrency).toBe('COP');
      expect(offer.itemOffered.provider).toEqual({ '@id': `${SITE_URL}/#localbusiness` });
    }
  });

  it('cannot publish a plan price the plan data does not hold', () => {
    const { offers } = getOffers();

    maintenancePlans.forEach((plan) => {
      const offer = offers.find((candidate) => candidate.itemOffered.name.includes(plan.name));
      expect(offer).toBeDefined();
      expect(offer!.price).toBe(copAmount(plan.price));
      expect(offer!.itemOffered.description).toContain(plan.price);
      expect(offer!.itemOffered.description).toContain(plan.quarterly.price);
      expect(offer!.itemOffered.description).toContain('Montería');
    });
  });

  it('keeps the home title about repairs and inside the results snippet', () => {
    const title = String(homeMetadata.title);
    const description = String(homeMetadata.description);

    expect(title).toMatch(/Técnico de Computadores/);
    expect(title).toContain('Montería');
    expect(title).toContain('$69.900');
    expect(title.length).toBeLessThanOrEqual(60);

    expect(description).toContain('$69.900');
    expect(description.length).toBeLessThanOrEqual(160);
    expect(description).not.toMatch(/diagnóstico gratuito/i);
  });

  it('gives /empresas its own title, canonical URL and sitemap entry', () => {
    // The keyword leads the title; the price moves to the description so the title fits.
    expect(String(empresasMetadata.title)).toMatch(/Empresas en Montería/);
    expect(String(empresasMetadata.description)).toContain(cheapestBusinessPlan.price);
    expect(String(empresasMetadata.description).length).toBeLessThanOrEqual(158);
    expect(empresasMetadata.alternates?.canonical).toBe(EMPRESAS_PAGE_URL);
    expect(sitemap().map((entry) => entry.url)).toContain(EMPRESAS_PAGE_URL);
    expect(buildLlmsTxt()).toContain(EMPRESAS_PAGE_URL);
  });

  it('publishes the Saturday closing time the service conditions promise', () => {
    const { data } = getOffers();
    const hours = data.openingHoursSpecification as { opens: string; closes: string }[];

    expect(hours).toHaveLength(2);
    expect(hours[0]).toMatchObject({ opens: '08:00', closes: '18:00' });
    expect(hours[1]).toMatchObject({ opens: '08:00', closes: '12:00' });

    // Contract clause 2.1 closes Saturday at noon, and the fine print quotes it.
    expect(planConditions[0]).toContain('sábados de 8:00 a. m. a 12:00 m.');
  });

  it('keeps Next.js static assets, images, and fonts crawlable in robots.txt', () => {
    const robotsSource = fs.readFileSync(
      path.join(process.cwd(), 'src/app/robots.txt/route.ts'),
      'utf8'
    );
    expect(robotsSource).not.toContain('Disallow: /_next/static/');
    expect(robotsSource).not.toContain('Disallow: /_next/image/');
    expect(robotsSource).not.toContain('Disallow: /*.woff');
    expect(robotsSource).toContain('Disallow: /api/');
    expect(robotsSource).toContain('sitemap.xml');
  });
});

describe('FAQ page and AI surface', () => {
  it('renders every question and answer inside a collapsed native disclosure', () => {
    const { container } = render(<MaintenanceFaq />);
    const data = parseJsonLd(container);
    const details = container.querySelector('details');

    expect(details).not.toBeNull();
    expect(details).not.toHaveAttribute('open');
    expect(data['@type']).toBe('FAQPage');
    expect(data.mainEntity).toHaveLength(maintenanceFaq.length);

    maintenanceFaq.forEach(({ question, answer }, index) => {
      expect(data.mainEntity[index].name).toBe(question);
      expect(data.mainEntity[index].acceptedAnswer.text).toBe(answer);
      expect(screen.getByText(question)).toBeInTheDocument();
      expect(screen.getByText(answer)).toBeInTheDocument();
    });
  });

  it('answers with the same amounts the plan data holds', () => {
    const joined = maintenanceFaq.map(({ answer }) => answer).join('\n');

    expect(joined).toContain(cheapestPlan.price);
    expect(joined).toContain(priciestPlan.price);
    expect(joined).toContain(corporatePlan.floorPerEquipo);
    expect(joined).toContain(FEES.travel);
    expect(joined).toContain(FEES.reliquidation);
    expect(joined).toContain(BACKUP_PRICE);
    expect(joined).toContain('Montería');
  });

  it('publishes the canonical facts to AI crawlers from the same data', () => {
    const text = buildLlmsTxt();

    maintenancePlans.forEach((plan) => {
      expect(text).toContain(`${plan.name}: ${plan.price} COP al mes`);
    });
    expect(text).toContain(corporatePlan.floorPerEquipo);
    expect(text).toContain(auditOffer.price);
    expect(text).toContain(backupAddOn.price);
    expect(text).toContain('Montería');
    expect(text).toContain(SITE_URL);
  });
});

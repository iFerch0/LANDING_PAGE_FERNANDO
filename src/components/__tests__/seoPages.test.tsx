import { fireEvent, render, screen, within } from '@testing-library/react';
import type { Metadata } from 'next';
import ConsoleModelPage from '../ConsoleModelPage';
import ConversionTracker from '../ConversionTracker';
import EmpresasSchema from '../EmpresasSchema';
import GuidePage from '../GuidePage';
import LocalBusinessSchema from '../LocalBusinessSchema';
import SchoolsPage from '../SchoolsPage';
import sitemap from '@/app/sitemap';
import { metadata as homeMetadata } from '@/app/page';
import { metadata as consolasMetadata } from '@/app/consolas/page';
import { metadata as empresasMetadata } from '@/app/empresas/page';
import { metadata as schoolsMetadata } from '@/app/empresas/colegios/page';
import { metadata as webMetadata } from '@/app/desarrollo-web/page';
import { metadata as aboutMetadata } from '@/app/sobre-mi/page';
import { metadata as contactMetadata } from '@/app/contacto/page';
import { metadata as guidesMetadata } from '@/app/guias/page';
import { generateMetadata as consoleModelMetadata } from '@/app/consolas/[modelo]/page';
import { generateMetadata as guideMetadata } from '@/app/guias/[slug]/page';
import { SITE_URL } from '@/data/contact';
import { CONSOLE_STARTING_PRICE, formatCop } from '@/data/consoles';
import {
  combosForModel,
  consoleModelPath,
  consoleModels,
  servicesForModel,
  startingPriceFor,
} from '@/data/consoleModels';
import { guidePath, guides } from '@/data/guides';
import { buildLlmsTxt } from '@/data/llmsTxt';
import { PRICED_PLAN_OFFERS } from '../LocalBusinessSchema';
import { SCHOOLS_PAGE_URL, copAmount, schoolDayOffer } from '@/data/plans';
import { schoolExampleTotal, schoolFaq } from '@/data/schools';
import { DESCRIPTION_MAX, TITLE_MAX } from '@/lib/seo';
import { conversionForHref, serviceLineFor } from '@/lib/analytics';

function jsonLd(container: HTMLElement) {
  return Array.from(container.querySelectorAll('script[type="application/ld+json"]')).flatMap(
    (node) => {
      const data = JSON.parse(node.innerHTML);
      return Array.isArray(data) ? data : [data];
    }
  );
}

const byType = (scripts: Record<string, unknown>[], type: string) =>
  scripts.filter((script) => script['@type'] === type);

async function allMetadata(): Promise<[string, Metadata][]> {
  const models = await Promise.all(
    consoleModels.map(
      async (model) =>
        [
          consoleModelPath(model),
          await consoleModelMetadata({ params: Promise.resolve({ modelo: model.slug }) }),
        ] as [string, Metadata]
    )
  );
  const guidePages = await Promise.all(
    guides.map(
      async (guide) =>
        [
          guidePath(guide),
          await guideMetadata({ params: Promise.resolve({ slug: guide.slug }) }),
        ] as [string, Metadata]
    )
  );
  return [
    ['/', homeMetadata],
    ['/consolas', consolasMetadata],
    ['/empresas', empresasMetadata],
    ['/empresas/colegios', schoolsMetadata],
    ['/desarrollo-web', webMetadata],
    ['/sobre-mi', aboutMetadata],
    ['/contacto', contactMetadata],
    ['/guias', guidesMetadata],
    ...models,
    ...guidePages,
  ];
}

describe('Titles and descriptions fit the results page', () => {
  it('keeps every title and description short enough not to be cut', async () => {
    for (const [path, metadata] of await allMetadata()) {
      const title = String(metadata.title);
      const description = String(metadata.description);
      expect({ path, title, ok: title.length <= TITLE_MAX }).toEqual({ path, title, ok: true });
      expect({ path, description, ok: description.length <= DESCRIPTION_MAX }).toEqual({
        path,
        description,
        ok: true,
      });
    }
  });

  it('gives every page its own canonical URL and Open Graph site name', async () => {
    const all = await allMetadata();
    const canonicals = all.map(([, metadata]) => String(metadata.alternates?.canonical));
    expect(new Set(canonicals).size).toBe(all.length);
    all.forEach(([path, metadata]) => {
      expect(canonicals).toContain(path === '/' ? SITE_URL : `${SITE_URL}${path}`);
      expect(metadata.openGraph).toMatchObject({ siteName: 'FerchoTécnico', locale: 'es_CO' });
    });
  });

  it('lists every page in the sitemap and in llms.txt', async () => {
    const urls = sitemap().map((entry) => entry.url);
    const llms = buildLlmsTxt();
    for (const [path] of await allMetadata()) {
      const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
      expect(urls).toContain(url);
      if (path !== '/guias') {
        expect(llms).toContain(url);
      }
    }
  });
});

describe('One page per console', () => {
  it.each(consoleModels.map((model) => [model.shortName, model]))(
    '%s shows only its own prices, with a WhatsApp link per service',
    (_, model) => {
      render(<ConsoleModelPage model={model} />);
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
        `desde ${startingPriceFor(model.family)}`
      );
      const prices = document.getElementById('precios') as HTMLElement;
      servicesForModel(model).forEach((item) => {
        const row = within(prices).getByRole('heading', { name: item.name }).closest('li');
        expect(row).toHaveTextContent(item.price);
        expect(within(row as HTMLElement).getByRole('link', { name: /Agendar/ })).toHaveAttribute(
          'href',
          expect.stringContaining('wa.me')
        );
      });
      // A PS5 page never lists the PS3 or Switch services.
      expect(servicesForModel(model).every((item) => item.consoles.includes(model.family))).toBe(
        true
      );
    }
  );

  it.each(consoleModels.map((model) => [model.shortName, model]))(
    '%s publishes breadcrumb, priced Service and FAQ schema',
    (_, model) => {
      const { container } = render(<ConsoleModelPage model={model} />);
      const scripts = jsonLd(container);

      const [breadcrumb] = byType(scripts, 'BreadcrumbList') as {
        itemListElement: { item: string }[];
      }[];
      expect(breadcrumb.itemListElement.map((crumb) => crumb.item)).toEqual([
        SITE_URL,
        `${SITE_URL}/consolas`,
        `${SITE_URL}${consoleModelPath(model)}`,
      ]);

      const [service] = byType(scripts, 'Service') as {
        hasOfferCatalog: { itemListElement: { price: string }[] };
      }[];
      expect(service.hasOfferCatalog.itemListElement).toHaveLength(
        servicesForModel(model).length + combosForModel(model).length
      );

      const [faq] = byType(scripts, 'FAQPage') as { mainEntity: unknown[] }[];
      expect(faq.mainEntity).toHaveLength(model.faq.length);
    }
  );

  it('links every console page from the others', () => {
    const [first, ...rest] = consoleModels;
    render(<ConsoleModelPage model={first} />);
    rest.forEach((other) => {
      expect(
        screen.getByRole('link', { name: `Mantenimiento de ${other.fullName}` })
      ).toHaveAttribute('href', consoleModelPath(other));
    });
  });

  it('writes different copy for each console', () => {
    const intros = consoleModels.map((model) => model.intro.join(' '));
    expect(new Set(intros).size).toBe(consoleModels.length);
  });
});

describe('/empresas/colegios', () => {
  it('shows the school day price and a worked example', () => {
    render(<SchoolsPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      `${schoolDayOffer.pricePerEquipo} por equipo`
    );
    expect(screen.getAllByText(schoolExampleTotal, { exact: false }).length).toBeGreaterThan(0);
  });

  it('publishes a Service with the per-equipment price and the FAQ', () => {
    const { container } = render(<SchoolsPage />);
    const scripts = jsonLd(container);
    const [service] = byType(scripts, 'Service') as {
      url: string;
      offers: { price: string; eligibleQuantity: { minValue: number } };
    }[];
    expect(service.url).toBe(SCHOOLS_PAGE_URL);
    expect(service.offers.price).toBe(copAmount(schoolDayOffer.pricePerEquipo));
    expect(service.offers.eligibleQuantity.minValue).toBe(schoolDayOffer.minEquipos);
    expect((byType(scripts, 'FAQPage')[0] as { mainEntity: unknown[] }).mainEntity).toHaveLength(
      schoolFaq.length
    );
  });
});

describe('/empresas schema', () => {
  it('publishes a Service with the same priced plans as the business schema', () => {
    const { container } = render(<EmpresasSchema />);
    const scripts = jsonLd(container);
    const [service] = byType(scripts, 'Service') as {
      hasOfferCatalog: { itemListElement: unknown[] };
    }[];
    expect(service.hasOfferCatalog.itemListElement).toHaveLength(PRICED_PLAN_OFFERS.length);
    expect(byType(scripts, 'BreadcrumbList')).toHaveLength(1);
  });
});

describe('Guides', () => {
  it.each(guides.map((guide) => [guide.slug, guide]))(
    '%s renders an Article by Fernando that ends on a service page',
    (_, guide) => {
      const { container } = render(<GuidePage guide={guide} />);
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(guide.title);
      const [article] = byType(jsonLd(container), 'Article') as {
        author: { name: string };
        datePublished: string;
      }[];
      expect(article.author.name).toBe('Fernando Rhenals');
      expect(article.datePublished).toBe(guide.datePublished);
      expect(screen.getByRole('link', { name: guide.cta.label })).toHaveAttribute(
        'href',
        guide.cta.href
      );
    }
  );

  it('quotes prices from the price data', () => {
    const text = (slug: string) => {
      const guide = guides.find((candidate) => candidate.slug === slug)!;
      return JSON.stringify(guide);
    };
    expect(text('cada-cuanto-mantenimiento-consola')).toContain(CONSOLE_STARTING_PRICE);
    expect(text('mantenimiento-sala-de-sistemas-colegio')).toContain(schoolDayOffer.pricePerEquipo);
    expect(text('cuanto-cuesta-una-pagina-web-monteria')).toContain(formatCop(890_000));
  });

  it('never promises the first position on Google', () => {
    expect(JSON.stringify(guides)).not.toMatch(/primer(a|o)s? (lugar|posici)/i);
  });
});

describe('Business schema covers every line of work', () => {
  it('declares consoles, schools and web development, not only PCs', () => {
    const { container } = render(<LocalBusinessSchema />);
    const [data] = jsonLd(container) as {
      knowsAbout: string[];
      alternateName: string[];
      image: string;
      hasOfferCatalog: { itemListElement: { url?: string }[] };
    }[];
    const topics = data.knowsAbout.join(' ');
    expect(topics).toMatch(/Consolas/);
    expect(topics).toMatch(/PlayStation 5/);
    expect(topics).toMatch(/Desarrollo Web/);
    expect(topics).toMatch(/Colegios/);
    expect(data.alternateName).toContain('FerchoTécnico');
    expect(data.image).not.toContain('hero-poster');
    expect((data as unknown as { address: { postalCode: string } }).address.postalCode).toBe(
      '230004'
    );
    const urls = data.hasOfferCatalog.itemListElement.map((offer) => offer.url);
    expect(urls).toEqual(
      expect.arrayContaining([
        `${SITE_URL}/consolas`,
        `${SITE_URL}/desarrollo-web`,
        SCHOOLS_PAGE_URL,
      ])
    );
  });
});

describe('Conversion tracking', () => {
  it('classifies contact links and leaves the rest alone', () => {
    expect(conversionForHref('https://wa.me/573008474121?text=Hola')).toBe('whatsapp_click');
    expect(conversionForHref('tel:+573008474121')).toBe('phone_click');
    expect(conversionForHref('mailto:x@example.com')).toBe('email_click');
    expect(conversionForHref('https://www.google.com/maps/search/Monteria')).toBe(
      'directions_click'
    );
    expect(conversionForHref('/consolas')).toBeNull();
    expect(conversionForHref('https://www.instagram.com/iFerch0/')).toBeNull();
  });

  it('tags each event with the business line of the page', () => {
    expect(serviceLineFor('/')).toBe('pc');
    expect(serviceLineFor('/consolas/ps5')).toBe('consolas');
    expect(serviceLineFor('/empresas/colegios')).toBe('empresas');
    expect(serviceLineFor('/desarrollo-web')).toBe('web');
    expect(serviceLineFor('/guias/x')).toBe('guias');
    expect(serviceLineFor('/contacto')).toBe('general');
  });

  it('sends a WhatsApp click with where it happened, and nothing for other links', () => {
    const original = window.gtag;
    const gtag = jest.fn();
    window.gtag = gtag;
    render(
      <>
        <ConversionTracker />
        <section id="precios">
          <a href="https://wa.me/573008474121?text=Hola">Agendar</a>
          <a href="https://www.instagram.com/iFerch0/">Consolas</a>
        </section>
      </>
    );

    fireEvent.click(screen.getByText('Consolas'));
    expect(gtag).not.toHaveBeenCalled();

    fireEvent.click(screen.getByText('Agendar'));
    expect(gtag).toHaveBeenCalledWith(
      'event',
      'whatsapp_click',
      expect.objectContaining({ link_placement: 'precios', link_text: 'Agendar' })
    );
    window.gtag = original;
  });
});

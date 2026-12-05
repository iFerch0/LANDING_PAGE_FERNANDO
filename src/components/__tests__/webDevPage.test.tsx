import { render, screen, within } from '@testing-library/react';
import WebDevPage from '../WebDevPage';
import WebDevSchema from '../WebDevSchema';
import WebDevServices from '../WebDevServices';
import sitemap from '@/app/sitemap';
import { metadata as webMetadata } from '@/app/desarrollo-web/page';
import { buildLlmsTxt } from '@/data/llmsTxt';
import { formatCop } from '@/data/cop';
import {
  WEB_PAGE_PATH,
  WEB_PAGE_URL,
  WEB_STARTING_PRICE,
  WEB_RECURRING_COSTS_NOTE,
  webFaq,
  webMaintenance,
  webPackages,
  webProjects,
} from '@/data/webServices';

describe('/desarrollo-web page', () => {
  it('shows every package with its starting price and its own WhatsApp quote', () => {
    render(<WebDevPage />);
    webPackages.forEach((item) => {
      const card = screen.getByRole('heading', { name: item.name }).closest('article');
      expect(card).not.toBeNull();
      const scope = within(card as HTMLElement);
      expect(scope.getByText(formatCop(item.price))).toBeInTheDocument();
      const link = scope.getByRole('link', { name: /Cotizar este paquete/ });
      expect(link.getAttribute('href')).toContain('wa.me');
      expect(decodeURIComponent(link.getAttribute('href') ?? '')).toContain(item.name);
    });
  });

  it('keeps the packages ordered from cheapest to most expensive', () => {
    const prices = webPackages.map((item) => item.price);
    expect([...prices].sort((a, b) => a - b)).toEqual(prices);
    expect(WEB_STARTING_PRICE).toBe(formatCop(prices[0]));
  });

  it('shows only a public site, never screenshots of internal client systems', () => {
    render(<WebDevPage />);
    webProjects.forEach((project) => {
      expect(screen.getByRole('heading', { name: project.name })).toBeInTheDocument();
    });
    // Internal platforms (Farmatodo, TeleMed) hold confidential and patient data:
    // they are named, never pictured. Every image is the public ruta11.org.
    const images = screen.getAllByRole('img').filter((node) => node.tagName === 'IMG');
    expect(images.length).toBeGreaterThan(0);
    images.forEach((img) =>
      expect(img).toHaveAttribute('alt', expect.stringContaining('ruta11.org'))
    );
  });

  it('states that recurring costs are paid by the client and delivery times are estimates', () => {
    render(<WebDevPage />);
    expect(screen.getAllByText(WEB_RECURRING_COSTS_NOTE, { exact: false }).length).toBeGreaterThan(
      0
    );
    expect(screen.getAllByText(/Entrega estimada/)).toHaveLength(webPackages.length);
    // Hosting is a recurring cost, so it cannot be part of Fernando's monthly fee.
    expect(webMaintenance.includes.join(' ')).not.toMatch(/alojamiento/i);
  });

  it('never promises the first position on Google', () => {
    const { container } = render(<WebDevPage />);
    expect(container.textContent).not.toMatch(/primeras posiciones/i);
  });

  it('publishes breadcrumb, priced offers and FAQ as JSON-LD', () => {
    const { container } = render(<WebDevSchema />);
    const scripts = Array.from(
      container.querySelectorAll('script[type="application/ld+json"]')
    ).map((node) => JSON.parse(node.innerHTML));

    expect(scripts.map((s) => s['@type'])).toEqual(['BreadcrumbList', 'Service', 'FAQPage']);
    const offers = scripts[1].hasOfferCatalog.itemListElement;
    expect(offers).toHaveLength(webPackages.length + 2);
    expect(offers[0].priceSpecification.minPrice).toBe(webPackages[0].price);
    expect(scripts[2].mainEntity).toHaveLength(webFaq.length);
  });

  it('is exposed in metadata, sitemap and llms.txt', () => {
    expect(String(webMetadata.title)).toContain(WEB_STARTING_PRICE);
    expect(webMetadata.alternates?.canonical).toBe(WEB_PAGE_URL);
    expect(sitemap().map((entry) => entry.url)).toContain(WEB_PAGE_URL);

    const llms = buildLlmsTxt();
    expect(llms).toContain(WEB_PAGE_URL);
    expect(llms).toContain(`${webPackages[0].name}: desde ${formatCop(webPackages[0].price)} COP`);
  });
});

describe('Home web teaser', () => {
  it('keeps the #desarrollo-web anchor and links to the dedicated page', () => {
    const { container } = render(<WebDevServices />);
    expect(container.querySelector('#desarrollo-web')).not.toBeNull();
    expect(screen.getByRole('link', { name: /Ver paquetes y precios/ })).toHaveAttribute(
      'href',
      WEB_PAGE_PATH
    );
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(WEB_STARTING_PRICE);
  });
});

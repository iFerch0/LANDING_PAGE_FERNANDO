import { fireEvent, render, screen } from '@testing-library/react';
import ConsoleService from '../ConsoleService';
import ConsoleSchema from '../ConsoleSchema';
import sitemap from '@/app/sitemap';
import { metadata as consolesMetadata } from '@/app/consolas/page';
import { buildLlmsTxt } from '@/data/llmsTxt';
import {
  CONSOLE_STARTING_PRICE,
  consoleCombos,
  consoleConditions,
  consoleFaq,
  consoleHeroPhotos,
  consoleWorkGallery,
  getReadyGallerySlots,
  consoleServices,
  featuredConsoleCombo,
  formatCop,
  getConsoleItemWhatsAppUrl,
  parseCop,
} from '@/data/consoles';
import { SITE_URL } from '@/data/contact';

jest.mock('next/navigation', () => ({
  usePathname: () => '/consolas',
}));

const allPrices = [
  ...consoleServices.map((item) => item.price),
  ...consoleCombos.map((combo) => formatCop(combo.price)),
];

describe('Console pricing data', () => {
  it('ends every service and combo price in .900', () => {
    allPrices.forEach((price) => {
      expect(price).toMatch(/^\$\d{1,3}(\.\d{3})*$/);
      expect(price.endsWith('.900')).toBe(true);
    });
  });

  it('round-trips COP formatting', () => {
    expect(formatCop(84_900)).toBe('$84.900');
    expect(formatCop(159_900)).toBe('$159.900');
    expect(parseCop('$134.900')).toBe(134_900);
  });

  it('derives combo savings from the services and keeps every combo cheaper', () => {
    consoleCombos.forEach((combo) => {
      expect(combo.savings).toBe(combo.regularPrice - combo.price);
      expect(combo.savings).toBeGreaterThan(0);
    });
    expect(formatCop(featuredConsoleCombo.price)).toBe('$84.900');
    expect(formatCop(featuredConsoleCombo.savings)).toBe('$24.900');
  });

  it('derives the "desde" price and WhatsApp messages from the services', () => {
    expect(CONSOLE_STARTING_PRICE).toBe('$44.900');
    consoleServices.forEach((item) => {
      const url = decodeURIComponent(getConsoleItemWhatsAppUrl(item));
      expect(url).toContain(item.name);
      expect(url).toContain(`${item.price} COP`);
    });
  });

  it('never advertises loading games on modified consoles', () => {
    const copy = JSON.stringify({ consoleServices, consoleFaq, consoleConditions });
    expect(copy).not.toMatch(/carga de juegos|previamente configurada|programada/i);
    expect(buildLlmsTxt()).not.toMatch(/carga de juegos|previamente configurada/i);
  });
});

describe('Console maintenance page and SEO', () => {
  it('shows the combo hook in the hero and the combos section', () => {
    render(<ConsoleService />);

    const hook = screen.getByRole('link', { name: /Combo PS4 fresca y rápida/ });
    expect(hook).toHaveAttribute('href', '#combos');
    expect(hook).toHaveTextContent('$84.900');
    expect(hook).toHaveTextContent('$24.900');

    expect(screen.getByRole('heading', { name: /ahorre hasta \$24\.900/ })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Pedir este combo/ })).toHaveLength(
      consoleCombos.length
    );
  });

  it('filters services by console and links each card to WhatsApp with its price', () => {
    render(<ConsoleService />);

    expect(screen.getByText('Lo que sí hago')).toBeInTheDocument();
    expect(screen.getByText('Lo que no hago')).toBeInTheDocument();

    // First FAQ item starts open; clicking the second toggles it.
    const faqButtons = consoleFaq.map(({ question }) =>
      screen.getByRole('button', { name: (name) => name.startsWith(question) })
    );
    expect(faqButtons[0]).toHaveAttribute('aria-expanded', 'true');
    expect(faqButtons[1]).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(faqButtons[1]);
    expect(faqButtons[0]).toHaveAttribute('aria-expanded', 'false');
    expect(faqButtons[1]).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(screen.getByRole('tab', { name: 'Switch' }));
    expect(screen.getByRole('tab', { name: 'Switch' })).toHaveAttribute('aria-selected', 'true');
    const switchCard = screen
      .getByText('Nintendo Switch / Lite / OLED')
      .closest('article') as HTMLElement;
    expect(screen.queryByText('PlayStation 5 Pro')).not.toBeInTheDocument();
    expect(switchCard).toHaveTextContent('$64.900');
    const cta = switchCard.querySelector('a[href*="wa.me"]') as HTMLAnchorElement;
    expect(cta.href).toContain(encodeURIComponent('$64.900'));

    expect(screen.getByText(/8:00 AM - 6:00 PM/)).toBeInTheDocument();
  });

  it('shows an eye-catching "Pregunte por juegos" WhatsApp button and no paid games service', () => {
    render(<ConsoleService />);
    const gamesLinks = screen.getAllByRole('link', { name: /juegos/i });
    expect(gamesLinks.length).toBeGreaterThanOrEqual(2);
    gamesLinks.forEach((link) => {
      expect(link).toHaveAttribute(
        'href',
        expect.stringContaining(encodeURIComponent('preguntar por juegos'))
      );
    });
    expect(consoleServices.some((item) => /juegos/i.test(item.name))).toBe(false);
  });

  it('renders the mobile sticky WhatsApp bar', () => {
    render(<ConsoleService />);
    expect(
      screen.getByRole('link', { name: 'Agendar mantenimiento de consola por WhatsApp' })
    ).toHaveAttribute('href', expect.stringContaining('wa.me'));
  });

  it('publishes BreadcrumbList, Service offers (services + combos) in COP, and FAQPage JSON-LD', () => {
    const { container } = render(<ConsoleSchema />);
    const scripts = Array.from(
      container.querySelectorAll('script[type="application/ld+json"]')
    ).map((el) => JSON.parse(el.textContent ?? '{}'));

    expect(scripts).toHaveLength(3);
    expect(scripts[0]['@type']).toBe('BreadcrumbList');
    expect(scripts[1]['@type']).toBe('Service');
    expect(scripts[1].hasOfferCatalog.itemListElement).toHaveLength(
      consoleServices.length + consoleCombos.length
    );
    expect(scripts[1].hasOfferCatalog.itemListElement[0].priceCurrency).toBe('COP');
    expect(scripts[2]['@type']).toBe('FAQPage');
    expect(scripts[2].mainEntity).toHaveLength(consoleFaq.length);
  });

  it('exposes /consolas in metadata, sitemap, and llms.txt', () => {
    expect(String(consolesMetadata.title)).toContain('$44.900');
    expect(consolesMetadata.alternates?.canonical).toBe(`${SITE_URL}/consolas`);

    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain(`${SITE_URL}/consolas`);

    const llms = buildLlmsTxt();
    expect(llms).toContain(`${SITE_URL}/consolas`);
    expect(llms).toContain('Combo PS4 fresca y rápida: $84.900 COP');
  });
});

describe('Console page imagery', () => {
  it('shows every product photo in the header', () => {
    render(<ConsoleService />);
    consoleHeroPhotos.forEach((photo) => {
      expect(screen.getByAltText(photo.alt)).toBeInTheDocument();
    });
  });

  it('keeps the workshop gallery hidden until there is a real photo', () => {
    render(<ConsoleService />);
    expect(getReadyGallerySlots(consoleWorkGallery)).toHaveLength(0);
    expect(screen.queryByText('Trabajos en el taller')).not.toBeInTheDocument();
  });

  it('shows a slot once it has a photo or a complete before/after pair', () => {
    const base = { id: 'x', title: 't', caption: 'c' };
    expect(getReadyGallerySlots([{ ...base, image: '/a.webp' }])).toHaveLength(1);
    expect(getReadyGallerySlots([{ ...base, beforeImage: '/a.webp' }])).toHaveLength(0);
    expect(
      getReadyGallerySlots([{ ...base, beforeImage: '/a.webp', afterImage: '/b.webp' }])
    ).toHaveLength(1);
  });
});

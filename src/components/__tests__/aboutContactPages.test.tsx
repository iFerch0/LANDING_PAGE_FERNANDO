import { render, screen, within } from '@testing-library/react';
import AboutPage from '../AboutPage';
import ContactPage from '../ContactPage';
import sitemap from '@/app/sitemap';
import { metadata as aboutMetadata } from '@/app/sobre-mi/page';
import { metadata as contactMetadata } from '@/app/contacto/page';
import { buildLlmsTxt } from '@/data/llmsTxt';
import { CONTACT, SITE_URL } from '@/data/contact';
import { aboutStory } from '@/data/about';
import { businessHours } from '@/data/footer';
import { SERVICE_LINKS } from '@/data/siteNav';

describe('/sobre-mi', () => {
  it('tells the full story under its own h1 and links every service page', () => {
    render(<AboutPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Fernando Rhenals');
    aboutStory.forEach((paragraph) => expect(screen.getByText(paragraph)).toBeInTheDocument());
    const services = screen.getByRole('region', { name: 'En qué le puedo ayudar' });
    SERVICE_LINKS.forEach((link) =>
      expect(
        within(services).getByRole('link', { name: new RegExp(link.label) })
      ).toBeInTheDocument()
    );
  });
});

describe('/contacto', () => {
  it('shows phone, address, email and hours as plain text, not only a form', () => {
    const { container } = render(<ContactPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Montería/);
    expect(container).toHaveTextContent(CONTACT.phoneDisplay);
    expect(container).toHaveTextContent(CONTACT.addressFull);
    expect(screen.getByRole('link', { name: CONTACT.email })).toHaveAttribute(
      'href',
      `mailto:${CONTACT.email}`
    );
    businessHours.forEach((row) => expect(container).toHaveTextContent(row.hours));
    expect(screen.getByRole('link', { name: 'Llamar ahora' })).toHaveAttribute(
      'href',
      `tel:${CONTACT.phone}`
    );
  });
});

describe('About and contact pages in search', () => {
  it('have their own canonical URL, sitemap entry and llms.txt line', () => {
    expect(aboutMetadata.alternates?.canonical).toBe(`${SITE_URL}/sobre-mi`);
    expect(contactMetadata.alternates?.canonical).toBe(`${SITE_URL}/contacto`);
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toEqual(expect.arrayContaining([`${SITE_URL}/sobre-mi`, `${SITE_URL}/contacto`]));
    const llms = buildLlmsTxt();
    expect(llms).toContain(`${SITE_URL}/contacto`);
    expect(llms).toContain(`${SITE_URL}/sobre-mi`);
  });
});

describe('/contacto map', () => {
  it('embeds the workshop on Google Maps, lazily, with a title and directions', () => {
    render(<ContactPage />);
    const map = screen.getByTitle('Ubicación del taller en Google Maps');
    expect(map.tagName).toBe('IFRAME');
    expect(map).toHaveAttribute('loading', 'lazy');
    expect(map.getAttribute('src')).toContain(`${CONTACT.latitude},${CONTACT.longitude}`);
    expect(screen.getByRole('link', { name: 'Cómo llegar' }).getAttribute('href')).toContain(
      'maps/dir'
    );
  });
});

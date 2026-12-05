import { render, screen, within } from '@testing-library/react';
import EmpresasGallery from '../EmpresasGallery';
import EmpresasHero from '../EmpresasHero';
import EmpresasShowcase from '../EmpresasShowcase';
import EmpresasTeaser from '../EmpresasTeaser';
import {
  AUDIT_PRICE,
  EMPRESAS_PAGE_PATH,
  cheapestBusinessPlan,
  homePlan,
  maintenancePlans,
  schoolDayOffer,
} from '@/data/plans';

describe('/empresas header', () => {
  it('is the page h1, quotes the business starting price and leads to the audit', () => {
    const { container } = render(<EmpresasHero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/empresas y colegios/i);
    expect(container).toHaveTextContent(`${cheapestBusinessPlan.price}/mes`);

    const audit = screen.getByRole('link', {
      name: (name) => name.includes(`auditoría de ${AUDIT_PRICE}`),
    });
    expect(audit.getAttribute('href')).toContain('wa.me');
    expect(screen.getByRole('link', { name: 'Ver planes' })).toHaveAttribute('href', '#planes');
  });

  it('quotes the business plan, never the cheaper home plan, as the business price', () => {
    expect(cheapestBusinessPlan.audience).toBe('negocio');
    const businessPrices = maintenancePlans
      .filter((plan) => plan.audience === 'negocio')
      .map((plan) => Number(plan.price.replace(/\D/g, '')));
    expect(Number(cheapestBusinessPlan.price.replace(/\D/g, ''))).toBe(Math.min(...businessPrices));
  });
});

describe('Home strip for /empresas', () => {
  it('keeps the #planes anchor and links to the page with real prices', () => {
    const { container } = render(<EmpresasTeaser />);
    const section = container.querySelector('#planes') as HTMLElement;
    expect(section).not.toBeNull();
    expect(within(section).getByRole('link', { name: /Ver planes/ })).toHaveAttribute(
      'href',
      EMPRESAS_PAGE_PATH
    );
    expect(section).toHaveTextContent(cheapestBusinessPlan.price);
    expect(section).toHaveTextContent(homePlan.price);
    expect(section).toHaveTextContent(schoolDayOffer.pricePerEquipo);
  });
});

describe('/empresas hero illustration', () => {
  it('is one labelled image, marked as an example, with no client names', () => {
    const { container } = render(<EmpresasShowcase />);
    const figure = screen.getByRole('img', { name: /Ejemplo de lo que recibe su empresa/ });
    expect(figure).toBeInTheDocument();
    expect(container).toHaveTextContent('Ejemplo de informe');
    // Generic areas only: nothing that reads as a real customer.
    expect(container.textContent).not.toMatch(/S\.A\.S|Ltda|Colegio [A-Z]/);
  });
});

describe('/empresas office photos', () => {
  it('shows the real client-visit photos with descriptive text', () => {
    render(<EmpresasGallery />);
    expect(screen.getByRole('heading', { name: /oficina del cliente/ })).toBeInTheDocument();
    const images = screen.getAllByRole('img');
    expect(images.length).toBe(5);
    images.forEach((img) => expect(img.getAttribute('alt')?.length).toBeGreaterThan(20));
  });
});

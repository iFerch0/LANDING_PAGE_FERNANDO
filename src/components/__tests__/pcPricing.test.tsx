import { fireEvent, render, screen, within } from '@testing-library/react';
import ServicesGrid from '../ServicesGrid';
import LocalBusinessSchema from '../LocalBusinessSchema';
import { buildLlmsTxt } from '@/data/llmsTxt';
import { formatCop } from '@/data/cop';
import {
  compactServices,
  featuredPcCombo,
  getServiceStartingPrice,
  getServiceWhatsAppUrl,
  pcCombos,
} from '@/data/servicesCompact';

const allRows = compactServices.flatMap((service) => service.prices ?? []);

describe('PC service pricing data', () => {
  it('ends every service and combo price in .900', () => {
    [...allRows.map((row) => row.price), ...pcCombos.map((c) => formatCop(c.price))].forEach(
      (price) => expect(price).toMatch(/^\$\d{1,3}(\.\d{3})*\.900$|^\$\d{2}\.900$/)
    );
  });

  it('uses the lowest row as the "Desde" price', () => {
    const maintenance = compactServices.find((s) => s.title === 'Mantenimiento Preventivo')!;
    expect(getServiceStartingPrice(maintenance)).toBe('$69.900');
    const assembly = compactServices.find((s) => s.title.startsWith('Ensamble'))!;
    expect(getServiceStartingPrice(assembly)).toBeUndefined();
    expect(decodeURIComponent(getServiceWhatsAppUrl(maintenance))).toContain('desde $69.900 COP');
  });

  it('keeps every combo cheaper than its parts', () => {
    pcCombos.forEach((combo) => {
      expect(combo.savings).toBe(combo.regularPrice - combo.price);
      expect(combo.savings).toBeGreaterThan(0);
    });
    expect(formatCop(featuredPcCombo.price)).toBe('$149.900');
    expect(formatCop(featuredPcCombo.savings)).toBe('$29.900');
  });

  it('offers data recovery for logical damage only', () => {
    const recovery = compactServices.find((s) => s.title === 'Recuperación de Datos')!;
    expect(recovery.priceNote).toMatch(/No atendemos daño físico/);
    expect(recovery.description).not.toMatch(/dañados/);
    expect(buildLlmsTxt()).toContain('no atendemos daño físico');
  });
});

describe('ServicesGrid prices', () => {
  it('shows "Desde" on priced cards and keeps the breakdown in a closed disclosure', () => {
    render(<ServicesGrid />);
    const card = screen.getByText('Eliminación de Virus').closest('article') as HTMLElement;
    expect(card).toHaveTextContent('Desde $59.900 COP');
    const details = within(card).getByText('Ver precios').closest('details') as HTMLDetailsElement;
    expect(details.open).toBe(false);
    fireEvent.click(within(card).getByText('Ver precios'));
    expect(within(card).getByText('Limpieza profunda')).toBeInTheDocument();
  });

  it('shows the featured PC combo with its savings and links to the others', () => {
    render(<ServicesGrid />);
    expect(screen.getByText(`Combo · ${featuredPcCombo.name}`)).toBeInTheDocument();
    expect(screen.getByText(`Ahorre ${formatCop(featuredPcCombo.savings)}`)).toBeInTheDocument();
    pcCombos
      .filter((combo) => !combo.featured)
      .forEach((combo) =>
        expect(
          screen.getByRole('link', { name: `${combo.name} ${formatCop(combo.price)}` })
        ).toHaveAttribute('href', expect.stringContaining('wa.me'))
      );
  });

  it('publishes PC service prices in JSON-LD as minPrice offers', () => {
    const { container } = render(<LocalBusinessSchema />);
    const html = container.innerHTML;
    expect(html).toContain('"minPrice":"69900"');
    expect(html).not.toContain('discos mecánicos dañados');
  });
});

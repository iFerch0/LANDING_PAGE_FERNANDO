import { render, screen } from '@testing-library/react';
import ServicesGrid from '../ServicesGrid';
import { compactServices } from '@/data/servicesCompact';

describe('ServicesGrid Component', () => {
  it('renders services title', () => {
    render(<ServicesGrid />);
    expect(screen.getByText(/Qué necesita/)).toBeInTheDocument();
  });

  it('renders one card per service in the data source', () => {
    render(<ServicesGrid />);
    compactServices.forEach(({ title, duration }) => {
      expect(screen.getByText(title)).toBeInTheDocument();
      // Durations are not unique across services, so assert presence by count.
      expect(screen.getAllByText(duration).length).toBeGreaterThan(0);
    });
  });

  it('shows duration info', () => {
    render(<ServicesGrid />);
    expect(screen.getByText('Diagnóstico el mismo día')).toBeInTheDocument();
  });
});

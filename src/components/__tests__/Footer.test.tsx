import { render, screen } from '@testing-library/react';
import Footer from '../Footer';
import { businessHours } from '@/data/footer';

describe('Footer Component', () => {
  it('renders copyright text', () => {
    render(<Footer />);
    const texts = screen.getAllByText(/Fernando Rhenals/i);
    expect(texts.length).toBeGreaterThan(0);
  });

  it('renders contact information', () => {
    render(<Footer />);
    expect(screen.getByText(/300 847 4121/i)).toBeInTheDocument();
    expect(screen.getByText(/Montería, Córdoba/i)).toBeInTheDocument();
  });

  it('renders every business hour entry from the data source', () => {
    render(<Footer />);
    businessHours.forEach(({ day, hours }) => {
      expect(screen.getByText(day)).toBeInTheDocument();
      expect(screen.getByText(hours)).toBeInTheDocument();
    });
  });

  it('points external links to the contact data and isolates them with noopener', () => {
    const { container } = render(<Footer />);
    const externalLinks = container.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]');

    expect(externalLinks.length).toBeGreaterThan(0);
    externalLinks.forEach((link) => {
      expect(link.getAttribute('rel')).toMatch(/noopener/);
      expect(link.getAttribute('href')).toMatch(/^(https?:)?\/\//);
    });
  });
});

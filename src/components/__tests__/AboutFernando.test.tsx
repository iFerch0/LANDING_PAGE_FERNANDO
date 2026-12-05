import { render, screen } from '@testing-library/react';
import AboutFernando from '../AboutFernando';

describe('AboutFernando', () => {
  it('renders name and role', () => {
    render(<AboutFernando />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/Fernando\s+Rhenals/);
    expect(screen.getByText(/Ingeniero de Sistemas/)).toBeInTheDocument();
  });

  it('stays short on the home page and links to the full page', () => {
    render(<AboutFernando />);
    // Promises and specialties live on /sobre-mi now.
    expect(screen.queryByText('Garantía por escrito')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Conocer más sobre mí/ })).toHaveAttribute(
      'href',
      '/sobre-mi'
    );
  });

  it('presents Fernando in first person as a one-person shop', () => {
    render(<AboutFernando />);
    expect(screen.getByText('Sobre mí')).toBeInTheDocument();
    expect(screen.getByText(/Trabajo solo/)).toBeInTheDocument();
  });

  it('renders WhatsApp CTA with correct link', () => {
    render(<AboutFernando />);
    const cta = screen.getByText('Escríbame por WhatsApp').closest('a');
    expect(cta).toHaveAttribute('href', expect.stringContaining('wa.me'));
    expect(cta).toHaveAttribute('href', expect.stringContaining('revise%20mi%20equipo'));
    expect(cta).toHaveAttribute('target', '_blank');
    expect(cta).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders profile image with descriptive alt text', () => {
    render(<AboutFernando />);
    const img = screen.getByAltText(/Fernando Rhenals/);
    expect(img).toBeInTheDocument();
  });
});

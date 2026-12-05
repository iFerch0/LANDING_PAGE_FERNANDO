import { render, screen } from '@testing-library/react';
import Testimonials from '../Testimonials';
import { TRUST } from '@/data/trust';

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
});

describe('Testimonials', () => {
  it('shows the Google rating and links to the Google profile as a fallback', () => {
    render(<Testimonials />);
    expect(TRUST.rating).toBe('5.0');
    expect(screen.getByText(TRUST.rating)).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /Reseñas en Google/ });
    expect(link).toHaveAttribute('href', TRUST.googleReviewsUrl);
    expect(link).toHaveTextContent(TRUST.googleReviewsCount);
    expect(screen.queryByText(/verificadas/i)).not.toBeInTheDocument();
  });
});

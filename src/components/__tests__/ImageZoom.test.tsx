import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ImageZoom from '../ImageZoom';

describe('ImageZoom Component', () => {
  const sampleSrc = '/img/equipos-segunda/EQ-GAMER-01/1.jpg';
  const sampleAlt = 'Torre Gamer I9 10850K';

  it('renders image and loupe badge button', () => {
    render(<ImageZoom src={sampleSrc} alt={sampleAlt} />);

    const img = screen.getByRole('img', { name: sampleAlt });
    expect(img).toBeInTheDocument();

    const loupeBtn = screen.getByRole('button', { name: /Activar lupa de aumento/i });
    expect(loupeBtn).toBeInTheDocument();
    expect(screen.getByText('Lupa')).toBeInTheDocument();
  });

  it('toggles zoom state when clicking the loupe badge', () => {
    render(<ImageZoom src={sampleSrc} alt={sampleAlt} zoomScale={2.5} />);

    const loupeBtn = screen.getByRole('button', { name: /Activar lupa de aumento/i });
    fireEvent.click(loupeBtn);

    expect(screen.getByText('2.5x')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Desactivar lupa/i })).toBeInTheDocument();

    fireEvent.click(loupeBtn);
    expect(screen.getByText('Lupa')).toBeInTheDocument();
  });

  it('exposes the zoom state through aria-pressed on the toggle button', () => {
    render(<ImageZoom src={sampleSrc} alt={sampleAlt} />);

    const loupeBtn = screen.getByRole('button', { name: /Activar lupa de aumento/i });
    expect(loupeBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(loupeBtn);
    expect(loupeBtn).toHaveAttribute('aria-pressed', 'true');
    expect(loupeBtn).toHaveAccessibleName(/Desactivar lupa/i);

    fireEvent.click(loupeBtn);
    expect(loupeBtn).toHaveAttribute('aria-pressed', 'false');
  });

  it('offers a single tab stop for the zoom interaction', () => {
    const { container } = render(<ImageZoom src={sampleSrc} alt={sampleAlt} />);

    const focusable = container.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    expect(focusable).toHaveLength(1);
    expect(focusable[0]).toBe(screen.getByRole('button', { name: /Activar lupa/i }));
  });

  it('activates zoom on click and deactivates on second click without zooming on hover', () => {
    const { container } = render(<ImageZoom src={sampleSrc} alt={sampleAlt} />);

    // The container is a pointer convenience only; the accessible control is the
    // loupe button, so the container is looked up by class instead of by role.
    const containerEl = container.querySelector<HTMLElement>('[class*="zoomContainer"]');
    expect(containerEl).toBeTruthy();
    const surface = containerEl as HTMLElement;

    // Mock getBoundingClientRect
    jest.spyOn(surface, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 400,
      height: 400,
      right: 400,
      bottom: 400,
      x: 0,
      y: 0,
      toJSON: () => {},
    });

    // Hovering / mouse enter should NOT activate zoom
    fireEvent.mouseEnter(surface);
    expect(screen.getByText('Lupa')).toBeInTheDocument();

    fireEvent.mouseMove(surface, { clientX: 200, clientY: 100 });
    expect(screen.getByText('Lupa')).toBeInTheDocument();

    // Clicking the container activates zoom
    fireEvent.click(surface);
    expect(screen.getByText('2.2x')).toBeInTheDocument();

    // Clicking the container again deactivates zoom back to normal size
    fireEvent.click(surface);
    expect(screen.getByText('Lupa')).toBeInTheDocument();
  });
});

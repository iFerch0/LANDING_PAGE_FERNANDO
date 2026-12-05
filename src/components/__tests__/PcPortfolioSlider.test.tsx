import { render, screen, fireEvent } from '@testing-library/react';
import PcPortfolioSlider from '@/components/PcPortfolioSlider';
import { builds, getBuildDeliveryLabel } from '@/data/portfolio';

// FT-2025-11 is the 6th build (index 5) and its first two assets are videos.
const CLICKS_TO_REACH_VIDEO_BUILD = 5;

function goToBuildWithVideos() {
  const { container } = render(<PcPortfolioSlider />);
  const next = screen.getByRole('button', { name: 'Ver siguiente ensamble' });
  for (let i = 0; i < CLICKS_TO_REACH_VIDEO_BUILD; i += 1) {
    fireEvent.click(next);
  }
  return container;
}

describe('PcPortfolioSlider — builds copy', () => {
  it('opens with a mid-range build, its delivery date and approximate budget', () => {
    render(<PcPortfolioSlider />);
    expect(builds[0].budget).toBeDefined();
    expect(screen.getByRole('heading', { name: builds[0].name })).toBeInTheDocument();
    expect(screen.getByText(getBuildDeliveryLabel(builds[0].id) as string)).toBeInTheDocument();
    expect(screen.getByText(builds[0].budget as string)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Quiero un PC así' })).toHaveAttribute(
      'href',
      expect.stringContaining('wa.me')
    );
  });

  it('shows the build switcher before the card and keeps secondary parts collapsed', () => {
    const { container } = render(<PcPortfolioSlider />);
    const switcher = screen.getByRole('button', { name: 'Ver siguiente ensamble' });
    const cta = screen.getByRole('link', { name: 'Quiero un PC así' });
    expect(switcher.compareDocumentPosition(cta) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    const more = container.querySelector('details');
    expect(more).not.toBeNull();
    expect(more).not.toHaveAttribute('open');
    expect(more).toHaveTextContent(`Ver todas las piezas (${builds[0].specs.length})`);
  });

  it('formats delivery dates from the build id', () => {
    expect(getBuildDeliveryLabel('FT-2026-10')).toBe('Entregado en octubre de 2026');
    expect(getBuildDeliveryLabel('FT-2024-08-II')).toBe('Entregado en agosto de 2024');
    expect(getBuildDeliveryLabel('X')).toBeNull();
  });

  it('keeps internal notes and unrealistic AI figures out of the builds', () => {
    const copy = JSON.stringify(builds);
    expect(copy).not.toMatch(/programada a fin de mes|70B/);
  });
});

describe('PcPortfolioSlider — video assets', () => {
  it('renders a poster on the main autoplaying video', () => {
    const container = goToBuildWithVideos();

    const mainVideo = container.querySelector('video');
    expect(mainVideo).toBeTruthy();
    expect(mainVideo).toHaveAttribute('autoPlay');
    expect(mainVideo).toHaveAttribute('poster', '/img/portfolio/builds/FT-2025-11/1.poster.webp');
  });

  it('never preloads thumbnail videos and gives them a poster', () => {
    const container = goToBuildWithVideos();

    const thumbs = container.querySelectorAll('[class*="thumbStrip"] video');
    expect(thumbs.length).toBeGreaterThan(0);
    thumbs.forEach((video) => {
      expect(video).toHaveAttribute('preload', 'none');
      expect(video).toHaveAttribute('poster', expect.stringMatching(/\.poster\.webp$/));
    });
  });
});

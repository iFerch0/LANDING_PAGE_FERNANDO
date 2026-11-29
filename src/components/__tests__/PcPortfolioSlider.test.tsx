import { render, screen, fireEvent } from '@testing-library/react';
import PcPortfolioSlider from '@/components/PcPortfolioSlider';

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

describe('PcPortfolioSlider — video assets', () => {
  it('renders a poster on the main autoplaying video', () => {
    const container = goToBuildWithVideos();

    const mainVideo = container.querySelector('video');
    expect(mainVideo).toBeTruthy();
    expect(mainVideo).toHaveAttribute('autoPlay');
    expect(mainVideo).toHaveAttribute('poster', '/img/portfolio/builds/FT-2025-11/1.poster.jpg');
  });

  it('never preloads thumbnail videos and gives them a poster', () => {
    const container = goToBuildWithVideos();

    const thumbs = container.querySelectorAll('[class*="thumbStrip"] video');
    expect(thumbs.length).toBeGreaterThan(0);
    thumbs.forEach((video) => {
      expect(video).toHaveAttribute('preload', 'none');
      expect(video).toHaveAttribute('poster', expect.stringMatching(/\.poster\.jpg$/));
    });
  });
});

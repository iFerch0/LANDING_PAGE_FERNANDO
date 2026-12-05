import { render, screen, fireEvent, act } from '@testing-library/react';
import HeroSliderStatic from '../HeroSliderStatic';
import { HERO_SLIDES } from '../../data/heroSlides';

const counterText = () => document.querySelector('.counterCurrent')?.textContent;
const carousel = () => screen.getByRole('region', { name: 'Ofertas destacadas' });

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

describe('HeroSliderStatic — Content', () => {
  it('turns every ready slide into an offer with a CTA', () => {
    render(<HeroSliderStatic />);
    // The panel shows only the active slide's offer; step through all of them.
    HERO_SLIDES.forEach((slide) => {
      expect(screen.getByText(slide.price.amount)).toBeInTheDocument();
      slide.highlights.forEach((item) => expect(screen.getByText(item)).toBeInTheDocument());
      expect(screen.getByRole('link', { name: new RegExp(slide.cta.label) })).toHaveAttribute(
        'href',
        slide.cta.href
      );
      fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    });
  });

  it('keeps the offer text out of the photo area', () => {
    render(<HeroSliderStatic />);
    const media = carousel().querySelector('.media') as HTMLElement;
    expect(media).not.toBeNull();
    expect(media.textContent).not.toContain(HERO_SLIDES[0].price.amount);
    expect(media.textContent).not.toContain(HERO_SLIDES[0].title);
  });

  it('shows every photo slide that has its photo, including Fernando with a build', () => {
    expect(HERO_SLIDES.some((slide) => slide.id === 'fernando')).toBe(true);
    HERO_SLIDES.filter((slide) => slide.kind === 'photo').forEach((slide) =>
      expect(slide.src).toBeTruthy()
    );
  });

  it('starts with the before/after maintenance slide', () => {
    render(<HeroSliderStatic />);
    expect(HERO_SLIDES[0].kind).toBe('beforeAfter');
    expect(screen.getByText('Antes')).toBeInTheDocument();
    expect(screen.getByText('Después')).toBeInTheDocument();
  });

  it('uses no headings inside the carousel', () => {
    render(<HeroSliderStatic />);
    expect(carousel().querySelectorAll('h1, h2, h3, h4')).toHaveLength(0);
  });

  it('mounts images only for the current slide and its neighbours', () => {
    render(<HeroSliderStatic />);
    const slides = carousel().querySelectorAll('.slide');
    const hasVisual = (index: number) => Boolean(slides[index].querySelector('img, [role="img"]'));
    const last = slides.length - 1;
    // Slide 1 is current; slide 2 is next; the last one is previous. The rest wait.
    expect(hasVisual(0)).toBe(true);
    expect(hasVisual(1)).toBe(true);
    expect(hasVisual(last)).toBe(true);
    for (let i = 2; i < last; i++) {
      expect(hasVisual(i)).toBe(false);
    }
  });
});

describe('HeroSliderStatic — Controls', () => {
  it('renders prev/next, pause and one progress segment per slide', () => {
    render(<HeroSliderStatic />);
    expect(screen.getByRole('button', { name: 'Anterior' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Siguiente' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pausar carrusel' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Ir a imagen/i })).toHaveLength(
      HERO_SLIDES.length
    );
  });

  it('navigates with buttons and segments, wrapping around', () => {
    render(<HeroSliderStatic />);
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    expect(counterText()).toBe('2');
    fireEvent.click(screen.getByRole('button', { name: 'Anterior' }));
    fireEvent.click(screen.getByRole('button', { name: 'Anterior' }));
    expect(counterText()).toBe(String(HERO_SLIDES.length));
    const segments = screen.getAllByRole('button', { name: /Ir a imagen/i });
    fireEvent.click(segments[2]);
    expect(counterText()).toBe('3');
    expect(segments[2]).toHaveAttribute('aria-current', 'true');
  });

  it('handles arrow keys only while the carousel has focus', () => {
    render(<HeroSliderStatic />);
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(counterText()).toBe('1');

    fireEvent.keyDown(carousel(), { key: 'ArrowRight' });
    expect(counterText()).toBe('2');
    fireEvent.keyDown(carousel(), { key: 'ArrowLeft' });
    expect(counterText()).toBe('1');
  });
});

describe('HeroSliderStatic — Autoplay', () => {
  it('advances automatically and wraps around', () => {
    render(<HeroSliderStatic />);
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(counterText()).toBe('2');
    act(() => {
      jest.advanceTimersByTime(5000 * (HERO_SLIDES.length - 1));
    });
    expect(counterText()).toBe('1');
  });

  it('pauses on hover and resumes on leave', () => {
    render(<HeroSliderStatic />);
    fireEvent.mouseEnter(carousel());
    act(() => {
      jest.advanceTimersByTime(10000);
    });
    expect(counterText()).toBe('1');
    fireEvent.mouseLeave(carousel());
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(counterText()).toBe('2');
  });

  it('stops with the pause button and restarts with play', () => {
    render(<HeroSliderStatic />);
    fireEvent.click(screen.getByRole('button', { name: 'Pausar carrusel' }));
    // Clicking the button also focuses inside the carousel; blur it to isolate the button.
    fireEvent.blur(carousel());
    act(() => {
      jest.advanceTimersByTime(10000);
    });
    expect(counterText()).toBe('1');
    fireEvent.click(screen.getByRole('button', { name: 'Reanudar carrusel' }));
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(counterText()).toBe('2');
  });

  it('never auto-plays when the visitor prefers reduced motion', () => {
    const original = window.matchMedia;
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }));
    render(<HeroSliderStatic />);
    act(() => {
      jest.advanceTimersByTime(15000);
    });
    expect(counterText()).toBe('1');
    window.matchMedia = original;
  });
});

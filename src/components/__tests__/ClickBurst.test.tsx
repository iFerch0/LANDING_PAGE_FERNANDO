import { act, render } from '@testing-library/react';
import ClickBurst from '../ClickBurst';

const PARTICLES = [
  { glyph: '△', color: '#4ade80' },
  { glyph: '○', color: '#f87171' },
  { glyph: '✕', color: '#60a5fa' },
  { glyph: '□', color: '#f472b6' },
];

function mockMedia(finePointer: boolean, reducedMotion = false) {
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches: query.includes('pointer: fine') ? finePointer : reducedMotion,
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }));
}

function setup() {
  const target = document.createElement('section');
  target.id = 'zona';
  target.getBoundingClientRect = () =>
    ({ left: 10, top: 20, width: 400, height: 300, right: 410, bottom: 320 }) as DOMRect;
  document.body.appendChild(target);
  render(<ClickBurst targetId="zona" particleClassName="particle" particles={PARTICLES} />);
  return target;
}

const click = (target: HTMLElement) =>
  target.dispatchEvent(new MouseEvent('pointerdown', { clientX: 110, clientY: 70, button: 0 }));

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  jest.useRealTimers();
  document.body.innerHTML = '';
});

describe('ClickBurst', () => {
  it('spawns one decorative particle per symbol where the click happened, then cleans up', () => {
    mockMedia(true);
    const target = setup();
    click(target);

    const particles = target.querySelectorAll('.particle');
    expect(Array.from(particles).map((p) => p.textContent)).toEqual(['△', '○', '✕', '□']);
    particles.forEach((p) => {
      expect(p).toHaveAttribute('aria-hidden', 'true');
      expect((p as HTMLElement).style.left).toBe('100px');
      expect((p as HTMLElement).style.top).toBe('50px');
    });

    act(() => {
      jest.advanceTimersByTime(800);
    });
    expect(target.querySelectorAll('.particle')).toHaveLength(0);
  });

  it('stays off on touch screens and with reduced motion', () => {
    mockMedia(false);
    click(setup());
    expect(document.querySelectorAll('.particle')).toHaveLength(0);

    document.body.innerHTML = '';
    mockMedia(true, true);
    click(setup());
    expect(document.querySelectorAll('.particle')).toHaveLength(0);
  });
});

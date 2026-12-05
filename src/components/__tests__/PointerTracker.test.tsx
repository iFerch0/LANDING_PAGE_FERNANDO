import { render } from '@testing-library/react';
import PointerTracker from '../PointerTracker';

function mockMedia({
  finePointer,
  reducedMotion,
}: {
  finePointer: boolean;
  reducedMotion: boolean;
}) {
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches: query.includes('pointer: fine')
      ? finePointer
      : query.includes('reduce') && reducedMotion,
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }));
}

function setup() {
  const target = document.createElement('section');
  target.id = 'zona';
  target.getBoundingClientRect = () =>
    ({ left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100 }) as DOMRect;
  document.body.appendChild(target);
  render(<PointerTracker targetId="zona" />);
  return target;
}

function move(target: HTMLElement, clientX: number, clientY: number) {
  target.dispatchEvent(new MouseEvent('pointerenter'));
  target.dispatchEvent(new MouseEvent('pointermove', { clientX, clientY }));
}

beforeEach(() => {
  jest.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
    cb(0);
    return 1;
  });
});

afterEach(() => {
  jest.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('PointerTracker', () => {
  it('feeds the mouse position to CSS variables', () => {
    mockMedia({ finePointer: true, reducedMotion: false });
    const target = setup();
    move(target, 150, 25);

    expect(target.dataset.pointer).toBe('on');
    expect(target.style.getPropertyValue('--mx')).toBe('150px');
    expect(target.style.getPropertyValue('--my')).toBe('25px');
    expect(target.style.getPropertyValue('--rx')).toBe('0.500');
    expect(target.style.getPropertyValue('--ry')).toBe('-0.500');

    target.dispatchEvent(new MouseEvent('pointerleave'));
    expect(target.dataset.pointer).toBe('off');
    expect(target.style.getPropertyValue('--rx')).toBe('0');
  });

  it('does nothing on touch screens', () => {
    mockMedia({ finePointer: false, reducedMotion: false });
    const target = setup();
    move(target, 150, 25);
    expect(target.style.getPropertyValue('--mx')).toBe('');
  });

  it('does nothing when the visitor prefers reduced motion', () => {
    mockMedia({ finePointer: true, reducedMotion: true });
    const target = setup();
    move(target, 150, 25);
    expect(target.style.getPropertyValue('--mx')).toBe('');
  });
});

import { render } from '@testing-library/react';
import NetworkCursor from '../NetworkCursor';

describe('NetworkCursor', () => {
  beforeEach(() => {
    // jsdom has no canvas: the effect must simply stay off, never throw.
    jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('renders a decorative canvas that screen readers skip', () => {
    const section = document.createElement('section');
    section.id = 'zona';
    document.body.appendChild(section);
    const { container } = render(<NetworkCursor targetId="zona" />);
    const canvas = container.querySelector('canvas');
    expect(canvas).toHaveAttribute('aria-hidden', 'true');
  });

  it('does nothing when the target section is missing', () => {
    expect(() => render(<NetworkCursor targetId="no-existe" />)).not.toThrow();
  });
});

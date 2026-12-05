import { render } from '@testing-library/react';
import AhrefsAnalytics, { isProductionHost } from '../AhrefsAnalytics';

describe('AhrefsAnalytics', () => {
  it('counts only visits to the real domain', () => {
    expect(isProductionHost('www.ferchotecnico.com')).toBe(true);
    expect(isProductionHost('ferchotecnico.com')).toBe(true);
    expect(isProductionHost('localhost')).toBe(false);
    expect(isProductionHost('landing-git-main.vercel.app')).toBe(false);
    expect(isProductionHost('ferchotecnico.com.evil.example')).toBe(false);
  });

  it('loads nothing on localhost', () => {
    const { container } = render(<AhrefsAnalytics />);
    expect(container.innerHTML).toBe('');
  });
});

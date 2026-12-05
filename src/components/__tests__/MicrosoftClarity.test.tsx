import { render } from '@testing-library/react';
import { MicrosoftClarity, isValidClarityId } from '../MicrosoftClarity';

describe('MicrosoftClarity', () => {
  it('loads nothing without a project ID', () => {
    const { container } = render(<MicrosoftClarity />);
    expect(container.innerHTML).toBe('');
  });

  it('accepts only a plain project ID, so the variable cannot inject script', () => {
    expect(isValidClarityId('abc123xyz9')).toBe(true);
    expect(isValidClarityId('')).toBe(false);
    expect(isValidClarityId(undefined)).toBe(false);
    expect(isValidClarityId('abc"); alert(1); //')).toBe(false);
  });
});

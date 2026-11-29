import { openWhatsApp } from '../ContactForm/openWhatsApp';

describe('openWhatsApp', () => {
  const originalOpen = window.open;
  let openMock: jest.Mock;

  beforeEach(() => {
    openMock = jest.fn();
    window.open = openMock as unknown as typeof window.open;
  });

  afterEach(() => {
    window.open = originalOpen;
  });

  it('opens the url in a new tab', () => {
    openMock.mockReturnValue({ opener: {} });

    openWhatsApp('https://wa.me/573008474121', jest.fn());

    expect(openMock).toHaveBeenCalledWith('https://wa.me/573008474121', '_blank');
  });

  it('detaches the opener reference of the opened window', () => {
    const opened: { opener: unknown } = { opener: {} };
    openMock.mockReturnValue(opened);

    openWhatsApp('https://wa.me/573008474121', jest.fn());

    expect(opened.opener).toBeNull();
  });

  it('does not run the fallback when the popup opens', () => {
    openMock.mockReturnValue({ opener: {} });
    const onBlocked = jest.fn();

    openWhatsApp('https://wa.me/573008474121', onBlocked);

    expect(onBlocked).not.toHaveBeenCalled();
  });

  it('runs the fallback with the url when the popup is blocked', () => {
    openMock.mockReturnValue(null);
    const onBlocked = jest.fn();

    openWhatsApp('https://wa.me/573008474121', onBlocked);

    expect(onBlocked).toHaveBeenCalledTimes(1);
    expect(onBlocked).toHaveBeenCalledWith('https://wa.me/573008474121');
  });
});

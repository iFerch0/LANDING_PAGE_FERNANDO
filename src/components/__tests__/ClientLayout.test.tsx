import { render, screen, waitFor } from '@testing-library/react';
import ClientLayout from '@/app/ClientLayout';

const PURGE_KEY = 'sw-purge-v1';

function installBrowserMocks() {
  const unregister = jest.fn().mockResolvedValue(true);
  const getRegistrations = jest.fn().mockResolvedValue([{ unregister }]);
  const deleteCache = jest.fn().mockResolvedValue(true);
  const cachesKeys = jest.fn().mockResolvedValue(['legacy-cache']);

  Object.defineProperty(navigator, 'serviceWorker', {
    configurable: true,
    value: { getRegistrations },
  });
  Object.defineProperty(window, 'caches', {
    configurable: true,
    value: { keys: cachesKeys, delete: deleteCache },
  });

  return { getRegistrations, unregister, cachesKeys, deleteCache };
}

describe('ClientLayout — legacy service worker purge', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders its children', () => {
    installBrowserMocks();
    render(
      <ClientLayout>
        <span>contenido</span>
      </ClientLayout>
    );
    expect(screen.getByText('contenido')).toBeInTheDocument();
  });

  it('purges legacy service workers and caches once, then records it', async () => {
    const { getRegistrations, unregister, deleteCache } = installBrowserMocks();

    render(
      <ClientLayout>
        <span>contenido</span>
      </ClientLayout>
    );

    await waitFor(() => {
      expect(localStorage.getItem(PURGE_KEY)).toBe('1');
    });

    expect(getRegistrations).toHaveBeenCalledTimes(1);
    expect(unregister).toHaveBeenCalledTimes(1);
    expect(deleteCache).toHaveBeenCalledWith('legacy-cache');
  });

  it('does not purge again on subsequent loads', async () => {
    localStorage.setItem(PURGE_KEY, '1');
    const { getRegistrations, deleteCache } = installBrowserMocks();

    render(
      <ClientLayout>
        <span>contenido</span>
      </ClientLayout>
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(getRegistrations).not.toHaveBeenCalled();
    expect(deleteCache).not.toHaveBeenCalled();
  });
});

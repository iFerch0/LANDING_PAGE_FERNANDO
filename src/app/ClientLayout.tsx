'use client';

import RevealOnScroll from '@/components/RevealOnScroll';
import { useEffect } from 'react';

const SERVICE_WORKER_PURGE_KEY = 'sw-purge-v1';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const cleanupBrowserExtensions = () => {
      if (typeof document !== 'undefined') {
        const body = document.body;
        if (body.hasAttribute('cz-shortcut-listen')) {
          body.removeAttribute('cz-shortcut-listen');
        }
        const extensionAttributes = ['data-extension', 'extension-installed', 'browser-extension'];
        extensionAttributes.forEach((attr) => {
          if (body.hasAttribute(attr)) {
            body.removeAttribute(attr);
          }
        });
      }
    };

    /**
     * One-time purge of the removed PWA.
     *
     * This used to run on every load, which silently destroyed any cache
     * strategy added later. It is gated by a localStorage marker so it only
     * executes for visitors who still have the legacy service worker.
     */
    const purgeLegacyServiceWorkers = async () => {
      if (localStorage.getItem(SERVICE_WORKER_PURGE_KEY)) {
        return;
      }

      try {
        if ('serviceWorker' in navigator) {
          const registrations = await navigator.serviceWorker.getRegistrations();
          await Promise.all(registrations.map((registration) => registration.unregister()));
        }
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((key) => caches.delete(key)));
        }
        localStorage.setItem(SERVICE_WORKER_PURGE_KEY, '1');
      } catch {
        // Best-effort cleanup: never break the page over it.
      }
    };

    void purgeLegacyServiceWorkers();

    const timeoutId = setTimeout(cleanupBrowserExtensions, 100);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <>
      <RevealOnScroll />
      {children}
    </>
  );
}

'use client';

import { useEffect } from 'react';
import { conversionForHref, trackEvent } from '@/lib/analytics';

/** Where on the page the link sits: the nearest section id, or the site chrome. */
function placementOf(link: HTMLElement): string {
  if (link.closest('footer')) {
    return 'footer';
  }
  if (link.closest('header, nav')) {
    return 'navbar';
  }
  return link.closest('section[id]')?.id ?? link.closest('[id]')?.id ?? 'page';
}

/**
 * One delegated listener for every contact link on the site (WhatsApp, phone,
 * e-mail, maps), so no button needs its own tracking code and a new button is
 * measured the day it ships.
 */
export default function ConversionTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) {
        return;
      }

      const name = conversionForHref(link.getAttribute('href') ?? '');
      if (!name) {
        return;
      }

      trackEvent(name, {
        link_placement: placementOf(link),
        link_text: (link.textContent?.trim() || link.getAttribute('aria-label') || '')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 80),
      });
    };

    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}

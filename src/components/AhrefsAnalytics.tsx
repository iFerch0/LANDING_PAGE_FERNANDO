'use client';

import { useSyncExternalStore } from 'react';
import Script from 'next/script';
import { SITE_URL } from '@/data/contact';

/** Public site key from Ahrefs Web Analytics; it identifies the site, it is not a secret. */
const AHREFS_ANALYTICS_KEY = 't2oDVWeEjR/Xj2lXOhrrZA';

const SITE_HOST = new URL(SITE_URL).hostname.replace(/^www\./, '');

/** True only on ferchotecnico.com, so local tests and preview deploys are not counted. */
export const isProductionHost = (hostname: string): boolean =>
  hostname === SITE_HOST || hostname.endsWith(`.${SITE_HOST}`);

const noSubscription = () => () => {};

/**
 * Ahrefs Web Analytics: cookieless visit counts, shown next to the SEO data in
 * Ahrefs Webmaster Tools. Loaded when the browser is idle.
 */
export default function AhrefsAnalytics() {
  // false on the server and during hydration, then the real host in the browser.
  const enabled = useSyncExternalStore(
    noSubscription,
    () => isProductionHost(window.location.hostname),
    () => false
  );

  if (!enabled) {
    return null;
  }

  return (
    <Script
      id="ahrefs-analytics"
      src="https://analytics.ahrefs.com/analytics.js"
      data-key={AHREFS_ANALYTICS_KEY}
      strategy="lazyOnload"
    />
  );
}

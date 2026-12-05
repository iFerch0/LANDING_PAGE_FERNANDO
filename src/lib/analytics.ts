/**
 * Conversion events for Google Analytics 4.
 *
 * The site sells through WhatsApp and phone calls, so a page view says little:
 * what matters is which page and which button produced the contact. Every event
 * carries the service line of the page, so GA4 can answer "do the console pages
 * bring clients?" without a custom report.
 *
 * No personal data is ever sent: no name, phone number or message text.
 *
 * In GA4, mark `whatsapp_click`, `phone_click` and `contact_form_submit` as key
 * events (Admin → Events) to see them as conversions.
 */

export type ConversionEvent =
  'whatsapp_click' | 'phone_click' | 'email_click' | 'directions_click' | 'contact_form_submit';

export type ServiceLine = 'pc' | 'consolas' | 'empresas' | 'web' | 'guias' | 'general';

/** Which business line a path belongs to. The home page sells PC repairs. */
export function serviceLineFor(pathname: string): ServiceLine {
  if (pathname === '/' || pathname === '') {
    return 'pc';
  }
  if (pathname.startsWith('/consolas')) {
    return 'consolas';
  }
  if (pathname.startsWith('/empresas')) {
    return 'empresas';
  }
  if (pathname.startsWith('/desarrollo-web')) {
    return 'web';
  }
  if (pathname.startsWith('/guias')) {
    return 'guias';
  }
  return 'general';
}

/** Classifies a link by its destination, or null when it is not a contact link. */
export function conversionForHref(href: string): ConversionEvent | null {
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com)\//i.test(href)) {
    return 'whatsapp_click';
  }
  if (href.startsWith('tel:')) {
    return 'phone_click';
  }
  if (href.startsWith('mailto:')) {
    return 'email_click';
  }
  if (/^https?:\/\/(www\.)?(google\.[a-z.]+\/maps|maps\.app\.goo\.gl|waze\.com)/i.test(href)) {
    return 'directions_click';
  }
  return null;
}

/**
 * Sends an event. `window.gtag` is defined by the inline GA snippet right after
 * hydration and only queues into `dataLayer`; gtag.js itself loads later and
 * replays the queue, so a click in the first seconds is not lost.
 * Without a measurement ID (local development) there is no gtag and nothing is sent.
 */
export function trackEvent(
  name: ConversionEvent,
  params: Record<string, string | number | undefined> = {}
): void {
  if (typeof window === 'undefined') {
    return;
  }

  const payload = {
    service_line: serviceLineFor(window.location.pathname),
    page_path: window.location.pathname,
    ...params,
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', name, payload);
  }
}

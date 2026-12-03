/**
 * Trust claims shown across the landing page. Keep them here so the hero,
 * testimonials and contact form can never quote different numbers.
 * Ratings are NOT published in JSON-LD: Google ignores self-served reviews
 * for LocalBusiness; the real reviews come from the Google widget.
 */
export const TRUST = {
  rating: '4.9',
  ratingScale: '5',
  pcsRepaired: '500+',
  /** The only time promise on the site: diagnosis, not repair, is same-day. */
  sameDayPromise: 'Diagnóstico el mismo día',
  responseTime: '<24',
  warrantyDays: 30,
} as const;

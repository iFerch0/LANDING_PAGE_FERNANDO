/**
 * Trust claims shown across the landing page. Keep them here so the hero,
 * testimonials and contact form can never quote different numbers.
 * Ratings are NOT published in JSON-LD: Google ignores self-served reviews
 * for LocalBusiness; the real reviews come from the Google widget.
 */
export const TRUST = {
  /** Matches the Google Business profile (the review widget shows the live value). */
  rating: '5.0',
  ratingScale: '5',
  /** Rounded down on purpose so it stays true as new reviews arrive. */
  googleReviewsCount: '100+',
  googleReviewsUrl: 'https://share.google/lhu08fZ7BkXA9JMeB',
  pcsRepaired: '500+',
  /** The only time promise on the site: diagnosis, not repair, is same-day. */
  sameDayPromise: 'Diagnóstico el mismo día',
  responseTime: '<24',
  warrantyDays: 30,
} as const;

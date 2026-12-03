/** Formats a COP amount the way the site prints prices: 84900 -> "$84.900". */
export const formatCop = (amount: number): string =>
  `$${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;

/** Parses a printed COP price back to a number: "$84.900" -> 84900. */
export const parseCop = (formatted: string): number => Number(formatted.replace(/\D/g, ''));

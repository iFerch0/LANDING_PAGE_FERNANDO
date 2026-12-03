export interface BusinessHour {
  day: string;
  hours: string;
}

export const BUSINESS_TIMEZONE = 'America/Bogota';

/**
 * Single source of truth for business hours across Navbar, Hero, Footer, and /consolas.
 */
export const BUSINESS_HOURS: BusinessHour[] = [
  { day: 'Lun - Vie', hours: '8:00 AM - 6:00 PM' },
  { day: 'Sábados', hours: '8:00 AM - 12:00 M' },
  { day: 'Domingos y festivos', hours: 'Cerrado' },
];

export const BUSINESS_HOURS_COMPACT = 'Lun-Vie 8AM-6PM · Sáb 8AM-12M';

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/**
 * Returns true only when `date` falls inside business hours in America/Bogota:
 * - Monday to Friday: 08:00 - 18:00
 * - Saturday: 08:00 - 12:00
 * - Sunday: closed
 */
export function isOpenNow(date: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: BUSINESS_TIMEZONE,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? '';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '0';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '0';

  const day = WEEKDAY_MAP[weekdayStr] ?? 0;
  const hour = Number(hourStr) % 24;
  const minute = Number(minuteStr);
  const totalMinutes = hour * 60 + minute;

  if (day >= 1 && day <= 5) {
    return totalMinutes >= 8 * 60 && totalMinutes < 18 * 60;
  }
  if (day === 6) {
    return totalMinutes >= 8 * 60 && totalMinutes < 12 * 60;
  }
  return false;
}

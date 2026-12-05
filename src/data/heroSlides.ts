import { formatCop } from './cop';
import { CONSOLE_STARTING_PRICE } from './consoles';
import { whatsappUrl } from './contact';
import { cheapestPlan } from './plans';
import {
  compactServices,
  featuredPcCombo,
  getPcComboWhatsAppUrl,
  getServiceStartingPrice,
} from './servicesCompact';

/**
 * Hero slides are offers, not decoration: each one carries a price and a CTA.
 * Prices come from the same data as the rest of the page, so they cannot drift.
 *
 * - `photo`: one image.
 * - `beforeAfter`: two images side by side (dust vs. clean).
 *
 * A slide whose photo is still missing stays in the data with `src: null` and is
 * skipped by `HERO_SLIDES` until the file exists.
 */
export type HeroSlideKind = 'photo' | 'beforeAfter';

export interface HeroSlideCta {
  label: string;
  href: string;
  /** Opens WhatsApp in a new tab. */
  external?: boolean;
}

/** Price block: "Desde" above, the amount large, "/mes" small beside it. */
export interface HeroSlidePrice {
  label?: string;
  amount: string;
  suffix?: string;
}

export interface HeroSlide {
  id: string;
  kind: HeroSlideKind;
  /** `photo`: image path, or null while the photo is pending. */
  src?: string | null;
  beforeSrc?: string;
  afterSrc?: string;
  /** Describes what the image really shows. */
  alt: string;
  tag: string;
  title: string;
  /** Up to three short benefits, shown as chips. Each must be true of the offer. */
  highlights: string[];
  price: HeroSlidePrice;
  cta: HeroSlideCta;
  objectPosition?: string;
}

const maintenance = compactServices.find((service) => service.title === 'Mantenimiento Preventivo');
const maintenanceFrom = maintenance ? getServiceStartingPrice(maintenance) : undefined;

const ALL_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'antes-despues',
    kind: 'beforeAfter',
    beforeSrc: '/img/portfolio/maintenance/MT-2025-08/antes/1.JPG',
    afterSrc: '/img/portfolio/maintenance/MT-2025-08/despues/1.jpg',
    alt: 'PC de escritorio con polvo acumulado y telarañas en el fondo y la fuente antes del mantenimiento, y el mismo equipo limpio y ordenado después',
    tag: 'Mantenimiento real · Antes y después',
    title: 'Así queda su equipo por dentro',
    highlights: ['Limpieza interna', 'Pasta térmica', 'Garantía 30 días'],
    price: { label: 'Desde · PC de escritorio', amount: maintenanceFrom ?? '$69.900' },
    cta: { label: 'Ver precios', href: '#servicios' },
  },
  {
    id: 'combo-pc',
    kind: 'photo',
    src: '/img/hero/0.jpg',
    alt: 'PC gamer abierto con ventiladores de luz roja, disipador AMD y fuente Corsair CX750 sobre un escritorio de madera',
    tag: `Combo · ${featuredPcCombo.name}`,
    title: featuredPcCombo.includes.join(' + '),
    highlights: ['Limpieza interna', 'Windows limpio', 'Respaldo de datos'],
    price: {
      label: `Ahorre ${formatCop(featuredPcCombo.savings)}`,
      amount: formatCop(featuredPcCombo.price),
    },
    cta: { label: 'Pedir combo', href: getPcComboWhatsAppUrl(featuredPcCombo), external: true },
    objectPosition: 'center center',
  },
  {
    id: 'planes-negocios',
    kind: 'photo',
    src: '/img/hero/10.jpg',
    alt: 'Computador de oficina HP abierto durante un mantenimiento, con el disipador y la bahía de discos a la vista',
    tag: 'Negocios y oficinas',
    title: 'Planes de mantenimiento con visitas programadas',
    highlights: ['Limpieza interna', 'Pasta térmica', 'Soporte remoto'],
    price: { label: 'Desde', amount: cheapestPlan.price, suffix: '/mes' },
    cta: { label: 'Ver planes', href: '#planes' },
    objectPosition: 'center center',
  },
  {
    id: 'consolas',
    kind: 'photo',
    // Product photo; replace it with a photo of an opened console once one is serviced.
    src: '/img/consolas/ps4-frontal.webp',
    alt: 'PlayStation 4 negra vista de frente con un control dorado encima',
    tag: 'Nuevo · Consolas',
    title: 'PS5, PS4, Xbox y Nintendo Switch',
    highlights: ['Limpieza interna', 'Pasta térmica', 'Garantía 30 días'],
    price: { label: 'Desde', amount: CONSOLE_STARTING_PRICE },
    cta: { label: 'Ver consolas', href: '/consolas' },
  },
  {
    // Pending: a photo of Fernando's hands working on an open computer.
    // Put it at public/img/hero/fernando.jpg and set `src` to that path.
    id: 'fernando',
    kind: 'photo',
    src: null,
    alt: 'Fernando Rhenals, Ingeniero de Sistemas, trabajando en un computador abierto',
    tag: 'Ingeniero de Sistemas',
    title: 'Atención directa, sin intermediarios',
    highlights: ['Respuesta rápida', 'Precio antes', 'Garantía 30 días'],
    price: { label: 'Diagnóstico', amount: 'Gratis' },
    cta: {
      label: 'Escribir por WhatsApp',
      href: whatsappUrl('Hola Fernando, necesito ayuda con mi computador'),
      external: true,
    },
  },
];

const isReady = (slide: HeroSlide): boolean => slide.kind !== 'photo' || Boolean(slide.src);

export const HERO_SLIDES: HeroSlide[] = ALL_HERO_SLIDES.filter(isReady);

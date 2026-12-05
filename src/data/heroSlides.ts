import { formatCop } from './cop';
import { CONSOLE_STARTING_PRICE } from './consoles';
import { whatsappUrl } from './contact';
import { EMPRESAS_PAGE_PATH, cheapestBusinessPlan } from './plans';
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
/** Gamer maintenance price, from the same price table as the Servicios section. */
const gamerMaintenancePrice =
  maintenance?.prices?.find((row) => row.id === 'mantenimiento-gamer')?.price ?? '$99.900';

const ALL_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'antes-despues',
    kind: 'beforeAfter',
    beforeSrc: '/img/portfolio/maintenance/MT-2025-08/antes/1.webp',
    afterSrc: '/img/portfolio/maintenance/MT-2025-08/despues/1.webp',
    alt: 'PC de escritorio con polvo acumulado y telarañas en el fondo y la fuente antes del mantenimiento, y el mismo equipo limpio y ordenado después',
    tag: 'Mantenimiento real · Antes y después',
    title: 'Así queda su equipo por dentro',
    highlights: ['Limpieza interna', 'Pasta térmica', 'Garantía 30 días'],
    price: { label: 'Desde · PC de escritorio', amount: maintenanceFrom ?? '$69.900' },
    cta: { label: 'Ver precios', href: '#servicios' },
  },
  {
    // RTX 5070 photographed during the maintenance of a client's gaming PC.
    id: 'mantenimiento-gamer',
    kind: 'photo',
    src: '/img/hero/mantenimiento-gamer.webp',
    alt: 'Tarjeta de video ASUS TUF Gaming RTX 5070 durante el mantenimiento de un PC gamer',
    tag: 'PC Gamer',
    title: 'Mantenimiento para PC Gamer',
    highlights: ['Limpieza interna', 'Pasta premium', 'Prueba térmica'],
    price: { label: 'Desde', amount: gamerMaintenancePrice },
    cta: {
      label: 'Agendar',
      href: whatsappUrl(
        `Hola Fernando, quiero agendar el mantenimiento para mi PC Gamer (${gamerMaintenancePrice}).`
      ),
      external: true,
    },
    objectPosition: 'center center',
  },
  {
    id: 'combo-pc',
    kind: 'photo',
    src: '/img/hero/0.webp',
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
    src: '/img/hero/10.webp',
    alt: 'Computador de oficina HP abierto durante un mantenimiento, con el disipador y la bahía de discos a la vista',
    tag: 'Negocios y oficinas',
    title: 'Planes de mantenimiento con visitas programadas',
    highlights: ['Limpieza interna', 'Pasta térmica', 'Soporte remoto'],
    // The slide is tagged for businesses, so it quotes the business starting price.
    price: { label: 'Desde', amount: cheapestBusinessPlan.price, suffix: '/mes' },
    cta: { label: 'Ver planes', href: EMPRESAS_PAGE_PATH },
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
    // Fernando next to one of his builds (FT-2023-08, delivered in August 2023).
    id: 'fernando',
    kind: 'photo',
    src: '/img/hero/fernando.webp',
    alt: 'Fernando Rhenals junto a un PC armado por él, encendido junto a su monitor',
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

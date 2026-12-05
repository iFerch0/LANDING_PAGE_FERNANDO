import { consoleModelPath, consoleModels } from './consoleModels';
import { GUIDES_PATH } from './guides';
import { SCHOOLS_PAGE_PATH } from './plans';

/**
 * The site's service pages and sections, in the order a visitor thinks of them.
 * The navbar dropdown and the footer both read this list, so they never drift.
 * Hash links point at sections of the home page.
 */
export interface SiteLink {
  id: string;
  label: string;
  href: string;
  /**
   * Longer text for the footer. Link text tells Google what the target page is
   * about, so the footer says "Mantenimiento de consolas", not just "Consolas".
   */
  footerLabel?: string;
}

export const SERVICE_LINKS: SiteLink[] = [
  {
    id: 'servicios',
    label: 'Reparación de PC',
    href: '#servicios',
    footerLabel: 'Reparación de computadores',
  },
  { id: 'ensambles', label: 'Armado de PC', href: '#ensambles', footerLabel: 'Armado de PC gamer' },
  {
    id: 'empresas',
    label: 'Empresas y colegios',
    href: '/empresas',
    footerLabel: 'Soporte técnico para empresas',
  },
  {
    id: 'consolas',
    label: 'Consolas',
    href: '/consolas',
    footerLabel: 'Mantenimiento de consolas',
  },
  {
    id: 'desarrollo-web',
    label: 'Páginas web',
    href: '/desarrollo-web',
    footerLabel: 'Diseño de páginas web',
  },
];

/** Deeper pages linked from the footer: one per console, schools and guides. */
export const FOOTER_SPECIALTY_LINKS: SiteLink[] = [
  ...consoleModels.map((model) => ({
    id: `consola-${model.slug}`,
    label: `Mantenimiento de ${model.shortName}`,
    href: consoleModelPath(model),
  })),
  { id: 'colegios', label: 'Salas de sistemas para colegios', href: SCHOOLS_PAGE_PATH },
  { id: 'guias', label: 'Guías', href: GUIDES_PATH },
];

/** Home-page hash links work from any page once prefixed with "/". */
export const absoluteHref = (href: string): string => (href.startsWith('#') ? `/${href}` : href);

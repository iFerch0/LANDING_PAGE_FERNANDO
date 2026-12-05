/**
 * The site's service pages and sections, in the order a visitor thinks of them.
 * The navbar dropdown and the footer both read this list, so they never drift.
 * Hash links point at sections of the home page.
 */
export interface SiteLink {
  id: string;
  label: string;
  href: string;
}

export const SERVICE_LINKS: SiteLink[] = [
  { id: 'servicios', label: 'Reparación de PC', href: '#servicios' },
  { id: 'ensambles', label: 'Armado de PC', href: '#ensambles' },
  { id: 'empresas', label: 'Empresas y colegios', href: '/empresas' },
  { id: 'consolas', label: 'Consolas', href: '/consolas' },
  { id: 'desarrollo-web', label: 'Páginas web', href: '/desarrollo-web' },
];

/** Home-page hash links work from any page once prefixed with "/". */
export const absoluteHref = (href: string): string => (href.startsWith('#') ? `/${href}` : href);

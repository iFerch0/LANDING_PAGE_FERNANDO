import Link from 'next/link';
import { SITE_URL } from '@/data/contact';
import styles from './ContentPage.module.css';

export interface Crumb {
  name: string;
  /** Path from the site root. The last crumb is the current page. */
  path: string;
}

/** Visible breadcrumb plus its BreadcrumbList schema, built from the same list. */
export default function ContentBreadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  const all: Crumb[] = [{ name: 'Inicio', path: '/' }, ...crumbs];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.path === '/' ? SITE_URL : `${SITE_URL}${crumb.path}`,
    })),
  };

  return (
    <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ol className={styles.breadcrumbList}>
        {all.map((crumb, index) =>
          index === all.length - 1 ? (
            <li key={crumb.path} aria-current="page" className={styles.breadcrumbCurrent}>
              {crumb.name}
            </li>
          ) : (
            <li key={crumb.path}>
              <Link href={crumb.path} className={styles.breadcrumbLink}>
                {crumb.name}
              </Link>
            </li>
          )
        )}
      </ol>
    </nav>
  );
}

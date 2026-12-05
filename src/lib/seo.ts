import type { Metadata } from 'next';
import { SITE_URL } from '@/data/contact';

/** Brand appended by the layout's title template. */
export const SITE_NAME = 'FerchoTécnico';
export const TITLE_SUFFIX = ` | ${SITE_NAME}`;

/**
 * Google cuts titles around 600 px (about 60 characters) and descriptions near
 * 155. A page title stays under TITLE_MAX before the suffix, so the keyword and
 * the price are never the part that gets cut; at worst the brand is.
 */
export const TITLE_MAX = 52;
export const DESCRIPTION_MAX = 158;

interface PageMetadataInput {
  /** Page title without the brand suffix. */
  title: string;
  description: string;
  /** Path from the site root, e.g. "/consolas/ps5". */
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  type?: 'website' | 'article' | 'profile';
  /** Article dates (ISO), only for type "article". */
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * Metadata for one page. Next.js replaces the whole `openGraph` object of the
 * layout when a page defines its own, so site name and locale are repeated here.
 * The share image comes from the route's `opengraph-image`.
 */
export function pageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  type = 'website',
  publishedTime,
  modifiedTime,
}: PageMetadataInput): Metadata {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle ?? `${title}${TITLE_SUFFIX}`,
      description: ogDescription ?? description,
      url,
      siteName: SITE_NAME,
      locale: 'es_CO',
      type,
      ...(type === 'article' ? { publishedTime, modifiedTime, authors: ['Fernando Rhenals'] } : {}),
    },
  };
}

import { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/contact';
import { WEB_PAGE_URL } from '@/data/webServices';
import { EMPRESAS_PAGE_URL } from '@/data/plans';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${SITE_URL}/consolas`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: EMPRESAS_PAGE_URL,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: WEB_PAGE_URL,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/sobre-mi`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/contacto`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.7,
    },
  ];
}

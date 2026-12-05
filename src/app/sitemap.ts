import { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/contact';
import { WEB_PAGE_URL } from '@/data/webServices';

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
      url: WEB_PAGE_URL,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}

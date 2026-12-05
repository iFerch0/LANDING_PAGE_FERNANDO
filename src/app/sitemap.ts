import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/contact';
import { WEB_PAGE_URL } from '@/data/webServices';
import { EMPRESAS_PAGE_URL, SCHOOLS_PAGE_URL } from '@/data/plans';
import { CONSOLE_PAGE_PATH } from '@/data/consoles';
import { consoleModelPath, consoleModels } from '@/data/consoleModels';
import { GUIDES_PATH, guidePath, guides } from '@/data/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: SITE_URL, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: EMPRESAS_PAGE_URL, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: SCHOOLS_PAGE_URL, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    {
      url: `${SITE_URL}${CONSOLE_PAGE_PATH}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...consoleModels.map((model) => ({
      url: `${SITE_URL}${consoleModelPath(model)}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: WEB_PAGE_URL, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}${GUIDES_PATH}`, lastModified, changeFrequency: 'monthly', priority: 0.5 },
    ...guides.map((guide) => ({
      url: `${SITE_URL}${guidePath(guide)}`,
      lastModified: new Date(guide.dateModified),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/sobre-mi`, lastModified, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${SITE_URL}/contacto`, lastModified, changeFrequency: 'yearly', priority: 0.7 },
  ];
}

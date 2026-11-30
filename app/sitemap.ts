import type { MetadataRoute } from 'next';
import { GUIDE_ARTICLES } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || 'https://phsenergy.ng';
  const lastModified = new Date('2026-11-28');

  const staticRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/ev-chargers', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/ev-chargers/ac-chargers', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/ev-chargers/dc-fast-chargers', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/ev-chargers/portable-chargers', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/power-stations', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/business', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/installation', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/ev-guide', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/faq', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/about', priority: 0.75, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' as const },
  ];

  const articleRoutes = GUIDE_ARTICLES.map((article) => ({
    url: `${baseUrl}/ev-guide/${article.slug}`,
    lastModified: new Date(article.updatedAtIso),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...articleRoutes,
  ];
}

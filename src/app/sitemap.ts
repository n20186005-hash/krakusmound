import type { MetadataRoute } from 'next';

const baseUrl = 'https://krakusmound.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-10-08');
  return (['zh', 'en', 'pl', 'ru', 'de'] as const).map((locale) => ({
    url: `${baseUrl}/${locale}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: locale === 'pl' ? 1 : 0.8,
    alternates: {
      languages: {
        zh: `${baseUrl}/zh`,
        en: `${baseUrl}/en`,
        pl: `${baseUrl}/pl`,
        ru: `${baseUrl}/ru`,
        de: `${baseUrl}/de`,
        'x-default': `${baseUrl}/pl`,
      },
    },
  }));
}

import type { MetadataRoute } from 'next';
import { alternates, places } from '@/data/nearby';
import { zwierzyniecPath } from '@/data/zwierzyniec-route';
import { routing } from '@/i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/nearby', zwierzyniecPath, ...places.map(({ slug }) => `/nearby/${slug}`)];
  return paths.flatMap(path => routing.locales.map(locale => {
    const { canonical, languages } = alternates(path, locale);
    return { url: canonical, alternates: { languages } };
  }));
}

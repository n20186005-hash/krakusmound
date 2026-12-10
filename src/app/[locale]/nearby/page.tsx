import { setRequestLocale } from 'next-intl/server';
import { alternates, labels, places } from '@/data/nearby';
import { zwierzyniecPath, zwierzyniecTitle } from '@/data/zwierzyniec-route';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return {
    title: `${labels[locale][0]} | Krakus Mound`,
    description: labels[locale][1],
    alternates: alternates('/nearby', locale),
  };
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <h1 className="font-display text-4xl font-bold">{labels[locale][0]}</h1>
      <p className="mb-8 mt-3">{labels[locale][1]}</p>
      <p className="mb-6"><a className="underline" href={`/${locale}${zwierzyniecPath}`}>{zwierzyniecTitle[locale]}</a></p>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {places.map(place => (
          <li key={place.slug} className="overflow-hidden rounded-xl border" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
            <a href={`/${locale}/nearby/${place.slug}`} className="block">
              <img src={place.image} alt="" loading="lazy" className="aspect-video w-full object-cover" />
              <div className="p-4">
                <h2 className="font-display text-xl font-semibold">{place.names[locale]}</h2>
                <p className="mt-2 text-sm">{place.copy[locale]}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

import { setRequestLocale } from 'next-intl/server';
import { alternates, labels, placeMap, placeQuery, places, visitLabels } from '@/data/nearby';
import { practicalInfo, travelLabels } from '@/data/nearby-practical';
import { getMapListing } from '@/data/nearby-reviews';
import {
  accessNotes, moundHours, moundTransport, zwierzyniecIntro, zwierzyniecPath,
  zwierzyniecReturn, zwierzyniecStops, zwierzyniecTitle,
} from '@/data/zwierzyniec-route';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return {
    title: zwierzyniecTitle[locale],
    description: zwierzyniecIntro[locale],
    alternates: alternates(zwierzyniecPath, locale),
  };
}

export default async function ZwierzyniecWalk({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <article className="mx-auto max-w-4xl space-y-8">
      <header>
        <a className="underline" href={`/${locale}/nearby`}>{labels[locale][0]}</a>
        <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{zwierzyniecTitle[locale]}</h1>
        <p className="mt-4 text-lg">{zwierzyniecIntro[locale]}</p>
      </header>
      <ol className="ml-5 list-decimal space-y-8">
        {zwierzyniecStops.map(stop => {
          const place = places.find(item => item.slug === stop.slug);
          if (!place) return null;

          const map = getMapListing(stop.slug, placeQuery(place))?.url ?? placeMap(place);
          const practical = practicalInfo(stop.slug, locale);
          return (
            <li className="pl-2" key={stop.slug}>
              <h2 className="font-display text-2xl font-semibold">
                <a className="underline" href={`/${locale}/nearby/${stop.slug}`}>{place.names[locale]}</a>
              </h2>
              <p className="mt-2">{stop.text[locale]}</p>
              <p className="mt-2">{practical.schedule} · {practical.admission}</p>
              <p className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                <a className="underline" href={map}>Google Maps · {place.address}</a>
                {practical.source && <a className="underline" href={practical.source}>{travelLabels.reference[locale]}</a>}
                {stop.slug === 'kosciuszko-mound' && (
                  <a className="underline" href={moundHours}>{visitLabels[locale][6]}</a>
                )}
              </p>
              {stop.slug === 'kosciuszko-mound' && (
                <p className="mt-2">{accessNotes[stop.slug]?.text[locale]}{' '}
                  <a className="underline" href={accessNotes[stop.slug]?.source}>{travelLabels.reference[locale]}</a>
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <section>
        <h2 className="mb-2 font-display text-2xl font-semibold">{travelLabels.transport[locale]}</h2>
        <p>{zwierzyniecReturn[locale]}</p>
        <a className="mt-2 inline-block underline" href={moundTransport}>{travelLabels.reference[locale]}</a>
      </section>
    </article>
  );
}

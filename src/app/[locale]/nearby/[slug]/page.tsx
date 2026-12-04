import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { alternates, baseUrl, labels, openingHours, placeMap, placeQuery, places, visitLabels } from '@/data/nearby';
import { editorialLabels, getPlaceEditorial, localVisitorInfo, management } from '@/data/nearby-editorial';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find(item => item.slug === slug);
  if (!place) notFound();

  const links = alternates(`/nearby/${slug}`, locale);
  const title = `${place.names[locale]} | Kraków`;
  const description = place.copy[locale];
  return {
    title, description, alternates: links,
    openGraph: { title, description, url: links.canonical, images: [place.image] },
    twitter: { card: 'summary_large_image' as const, title, description, images: [place.image] },
  };
}

export default async function PlacePage({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find(item => item.slug === slug);
  if (!place) notFound();
  setRequestLocale(locale);

  const [nearby, , address, directions, reviews, hours, operator, photo, route, transit, more] = labels[locale];
  const [faq, mapQuestion, transportQuestion, nextQuestion, hoursQuestion, reviewQuestion, hoursHeading, walk] = visitLabels[locale];
  const next = places.find(item => item.slug === place.next);
  const nextHref = next && `/${locale}/nearby/${next.slug}`;
  const schedule = openingHours(place, locale);
  const name = place.names[locale];
  const editorial = getPlaceEditorial(slug, locale);
  const content = editorialLabels[locale];
  const map = placeMap(place);
  const transitUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(placeQuery(place))}&travelmode=transit`;
  const walkingUrl = next && slug !== 'liban-quarry'
    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(placeQuery(place))}&destination=${encodeURIComponent(placeQuery(next))}&travelmode=walking`
    : null;
  const manager = management[slug] ?? (place.operator ? { name: place.operator, url: place.official } : null);
  const url = alternates(`/nearby/${slug}`, locale).canonical;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name,
    url,
    alternateName: place.names.pl,
    description: place.copy[locale],
    hasMap: map,
    image: baseUrl + place.image,
    address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: 'Kraków', addressCountry: 'PL' },
  };

  return (
    <article className="mx-auto max-w-4xl space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <div>
        <a className="underline" href={`/${locale}/nearby`}>{nearby}</a>
        <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{name}</h1>
        <p className="my-4 text-lg">{place.address}, Kraków</p>
        <a className="underline" href={map}>{content.map} · {name}</a>
      </div>
      <figure>
        <img className="max-h-[32rem] w-full rounded-xl object-contain" src={place.image} alt={name} />
        <figcaption className="mt-2 text-sm"><a className="underline" href={place.photoPage}>{photo}</a></figcaption>
      </figure>
      <section className="rounded-xl border p-5 sm:p-6" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }} id="about">
        <h2 className="mb-3 font-display text-2xl font-semibold">{content.about} · {name}</h2>
        {manager && (
          <p className="mb-3">
            <strong>{operator}</strong> · {manager.url
              ? <a className="underline" href={manager.url}>{manager.name}</a>
              : manager.name}
          </p>
        )}
        <p>{editorial.history}</p>
        {!manager && (
          <a className="mt-3 inline-block underline" href={localVisitorInfo[slug] ?? "https://krakow.travel/"}>{content.city}</a>
        )}
      </section>
      <dl className="grid gap-4 rounded-xl border p-5 sm:grid-cols-2" style={{ borderColor: 'var(--border-color)' }}>
        <div><dt className="font-semibold">{address}</dt><dd>{place.address}, Kraków</dd></div>
        {schedule && <div><dt className="font-semibold">{hoursHeading}</dt><dd>{schedule}</dd></div>}
        <div><dt className="font-semibold">{directions}</dt><dd>{place.stop}</dd></div>
      </dl>
      <section id="visit">
        <h2 className="mb-2 font-display text-2xl font-semibold">{content.visit}</h2>
        <p>{place.copy[locale]}</p>
      </section>
      <section>
        <h2 className="mb-2 font-display text-2xl font-semibold">{route}</h2>
        <ol className="ml-5 list-decimal space-y-2">
          <li>{slug === 'liban-quarry'
            ? <a className="underline" href="#visit">{content.visit} · {name}</a>
            : <a className="underline" href={transitUrl}>{place.stop} · {place.address}, Kraków</a>}
          </li>
          <li><a className="underline" href="#photos">{content.photography} · {name}</a></li>
          {next && (
            <li>
              <a className="underline" href={nextHref}>{next.names[locale]}</a>
              {walkingUrl && <> · <a className="underline" href={walkingUrl}>{walk}</a></>}
            </li>
          )}
        </ol>
      </section>
      <section id="photos">
        <h2 className="mb-2 font-display text-2xl font-semibold">{content.photography}</h2>
        <p>{editorial.photoTip}</p>
      </section>
      <section id="directions">
        <h2 className="mb-2 font-display text-2xl font-semibold">{directions}</h2>
        <ul className="space-y-2">
          {slug !== 'liban-quarry' && <li><a className="underline" href={transitUrl}>{transit} · {place.stop}</a></li>}
          <li><a className="underline" href={map}>{content.map} · {name}</a></li>
          <li><a className="underline" href={map}>{reviews}</a></li>
          {place.official && <li><a className="underline" href={place.official}>{slug === 'liban-quarry' ? place.names[locale] : hours}</a></li>}
        </ul>
      </section>
      <section>
        <h2 className="mb-3 font-display text-2xl font-semibold">{faq}</h2>
        <dl className="space-y-4">
          <div><dt className="font-semibold">{mapQuestion}</dt><dd>{place.names.pl}, {place.address}, Kraków</dd></div>
          <div><dt className="font-semibold">{transportQuestion}</dt><dd>{slug === 'liban-quarry' ? place.stop : <a className="underline" href={transitUrl}>{transit} · {place.stop}</a>}</dd></div>
          {next && <div><dt className="font-semibold">{nextQuestion}</dt><dd><a className="underline" href={nextHref}>{next.names[locale]}</a></dd></div>}
          {place.official && place.slug !== 'liban-quarry' && <div><dt className="font-semibold">{hoursQuestion}</dt><dd>{schedule && <p>{schedule}</p>}<a className="underline" href={place.official}>{hours}</a></dd></div>}
          <div><dt className="font-semibold">{content.photoQuestion}</dt><dd><a className="underline" href="#photos">{content.photography} · {name}</a></dd></div>
          <div><dt className="font-semibold">{content.historyQuestion}</dt><dd><a className="underline" href="#about">{content.about} · {name}</a></dd></div>
          <div><dt className="font-semibold">{reviewQuestion}</dt><dd><a className="underline" href={map}>{reviews}</a></dd></div>
        </dl>
      </section>
      <a className="inline-block underline" href={`/${locale}/nearby`}>{more}</a>
    </article>
  );
}

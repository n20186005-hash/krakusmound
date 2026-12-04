import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { alternates, baseUrl, labels, openingHours, placeMap, places, visitLabels } from '@/data/nearby';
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
  const map = placeMap(place);
  const transitDestination = slug === 'liban-quarry' ? 'Kopiec Krakusa, Kraków' : `${place.names.pl}, ${place.address}, Kraków`;
  const transitUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(transitDestination)}&travelmode=transit`;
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
        <p className="my-4 text-lg">{place.copy[locale]}</p>
        <a className="underline" href={map}>{place.address}, Kraków</a>
      </div>
      <figure>
        <img className="max-h-[32rem] w-full rounded-xl object-contain" src={place.image} alt={name} />
        <figcaption className="mt-2 text-sm"><a className="underline" href={place.photoPage}>{photo}</a></figcaption>
      </figure>
      <dl className="grid gap-4 rounded-xl border p-5 sm:grid-cols-2" style={{ borderColor: 'var(--border-color)' }}>
        <div><dt className="font-semibold">{address}</dt><dd>{place.address}, Kraków</dd></div>
        {schedule && <div><dt className="font-semibold">{hoursHeading}</dt><dd>{schedule}</dd></div>}
        {place.operator && <div><dt className="font-semibold">{operator}</dt><dd><a className="underline" href={place.official}>{place.operator}</a></dd></div>}
      </dl>
      <section>
        <h2 className="mb-2 font-display text-2xl font-semibold">{route}</h2>
        <ol className="ml-5 list-decimal space-y-2">
          <li><a className="underline" href={map}>{place.address}, Kraków</a></li>
          <li>{place.copy[locale]}</li>
          {next && <li>{walk} · <a className="underline" href={nextHref}>{next.names[locale]}</a></li>}
        </ol>
      </section>
      <section>
        <h2 className="mb-2 font-display text-2xl font-semibold">{directions}</h2>
        <ul className="space-y-2">
          <li><a className="underline" href={transitUrl}>{transit} · {place.stop}</a></li>
          <li><a className="underline" href={map}>{reviews}</a></li>
          {place.official && <li><a className="underline" href={place.official}>{slug === 'liban-quarry' ? place.names[locale] : hours}</a></li>}
        </ul>
      </section>
      <section>
        <h2 className="mb-3 font-display text-2xl font-semibold">{faq}</h2>
        <dl className="space-y-4">
          <div><dt className="font-semibold">{mapQuestion}</dt><dd>{place.names.pl}, {place.address}, Kraków</dd></div>
          <div><dt className="font-semibold">{transportQuestion}</dt><dd><a className="underline" href={transitUrl}>{transit} · {place.stop}</a></dd></div>
          {next && <div><dt className="font-semibold">{nextQuestion}</dt><dd><a className="underline" href={nextHref}>{next.names[locale]}</a><p>{next.copy[locale]}</p></dd></div>}
          {place.official && place.slug !== 'liban-quarry' && <div><dt className="font-semibold">{hoursQuestion}</dt><dd>{schedule && <p>{schedule}</p>}<a className="underline" href={place.official}>{hours}</a></dd></div>}
          <div><dt className="font-semibold">{reviewQuestion}</dt><dd><a className="underline" href={map}>{reviews}</a></dd></div>
        </dl>
      </section>
      <a className="inline-block underline" href={`/${locale}/nearby`}>{more}</a>
    </article>
  );
}

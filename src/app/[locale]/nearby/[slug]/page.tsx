import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { alternates, baseUrl, labels, openingHours, placeMap, placeQuery, places, visitLabels } from '@/data/nearby';
import { editorialLabels, getPlaceEditorial, localVisitorInfo, management, stewardshipNotes } from '@/data/nearby-editorial';
import { practicalInfo, travelLabels, visitFaq } from '@/data/nearby-practical';
import { formatReview, formatReviewDate, getMapListing, reviewsByPlace } from '@/data/nearby-reviews';
import { accessNotes, moundHours, zwierzyniecPath, zwierzyniecStops, zwierzyniecTitle } from '@/data/zwierzyniec-route';
import { zwierzyniecGuides, zwierzyniecMedia } from '@/data/zwierzyniec-guides';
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

  const [nearby, , address, directions, reviews, , operator, photo, route, transit, more] = labels[locale];
  const [faq, mapQuestion, transportQuestion, nextQuestion, , , hoursHeading, walk] = visitLabels[locale];
  const next = places.find(item => item.slug === place.next);
  const nextHref = next && `/${locale}/nearby/${next.slug}`;
  const practical = practicalInfo(slug, locale, openingHours(place, locale));
  const specificQuestion = visitFaq[slug];
  const name = place.names[locale];
  const mapListing = getMapListing(slug, placeQuery(place));
  const rating = mapListing?.review ?? reviewsByPlace[slug];
  const ratingPlatform = mapListing?.review ? 'Google Maps' : 'Tripadvisor';
  const score = rating && formatReview(rating, locale);
  const editorial = getPlaceEditorial(slug, locale);
  const content = editorialLabels[locale];
  const guide = zwierzyniecGuides[slug]?.[locale];
  const media = zwierzyniecMedia[slug];
  const map = mapListing?.url ?? placeMap(place);
  const transitUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(placeQuery(place))}&travelmode=transit`;
  const stopUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.stop}, Kraków, Poland`)}`;
  const walkingUrl = next && slug !== 'liban-quarry'
    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(placeQuery(place))}&destination=${encodeURIComponent(placeQuery(next))}&travelmode=walking`
    : null;
  const manager = management[slug] ?? (place.operator ? { name: place.operator, url: place.official } : null);
  const stewardship = stewardshipNotes[slug];
  const accessNote = accessNotes[slug];
  const visitorSource = practical.source ?? place.official ?? manager?.url ?? localVisitorInfo[slug];
  const url = alternates(`/nearby/${slug}`, locale).canonical;
  const nearbyUrl = alternates('/nearby', locale).canonical;
  const related = slug === 'wawel-royal-castle' ? places.find(item => item.slug === 'planty') : undefined;
  const crumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Krakus Mound', item: `${baseUrl}/${locale}` },
      { '@type': 'ListItem', position: 2, name: nearby, item: nearbyUrl },
      { '@type': 'ListItem', position: 3, name, item: url },
    ],
  };
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [crumbs, {
      '@type': 'TouristAttraction',
      name,
      url,
      alternateName: place.names.pl,
      description: place.copy[locale],
      hasMap: map,
      image: media ? [baseUrl + place.image, baseUrl + media.image] : baseUrl + place.image,
      address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: 'Kraków', addressCountry: 'PL' },
    }],
  };

  const about = (
    <section className="rounded-xl border p-5 sm:p-6" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }} id="about">
      <h2 className="mb-3 font-display text-2xl font-semibold">{content.about} · {name}</h2>
      {manager && (
        <p className="mb-3">
          <strong>{operator}</strong> · {manager.url
            ? <a className="underline" href={manager.url}>{manager.name}</a>
            : manager.name}
        </p>
      )}
      {guide && <p>{guide.about}{media && <> <a className="underline" href={media.historySource}>{travelLabels.reference[locale]}</a></>}</p>}
      {stewardship && (
        <p>{stewardship.text[locale]} <a className="underline" href={stewardship.source}>{travelLabels.reference[locale]}</a></p>
      )}
      {!manager && (
        <a className="mt-3 inline-block underline" href={localVisitorInfo[slug] ?? "https://krakow.travel/"}>{content.city}</a>
      )}
    </section>
  );

  return (
    <article className="mx-auto max-w-4xl space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <div>
        <a className="underline" href={`/${locale}/nearby`}>{nearby}</a>
        <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{name}</h1>
        <p className="mt-4 text-lg">{practical.kind} · {travelLabels.location[locale]}</p>
        <p className="mt-2">{practical.schedule}</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          <a className="underline" href={map}>{content.map} · {name}</a>
          {rating && <a className="underline" href={rating.url}>{ratingPlatform} · {score}</a>}
          <a className="underline" href={map}>{travelLabels.reviews[locale]}</a>
        </div>
      </div>
      {guide && about}
      <figure>
        <img className="max-h-[32rem] w-full rounded-xl object-contain" src={place.image} alt={name} />
        <figcaption className="mt-2 text-sm"><a className="underline" href={place.photoPage}>{photo}</a></figcaption>
      </figure>
      <section>
        <h2 className="mb-2 font-display text-2xl font-semibold">{travelLabels.introduction[locale]}</h2>
        <p>{place.copy[locale]}</p>
      </section>
      {!guide && about}
      <section aria-labelledby="essential-info">
        <h2 id="essential-info" className="mb-3 font-display text-2xl font-semibold">{travelLabels.basics[locale]}</h2>
        <table className="w-full border text-left" style={{ borderColor: 'var(--border-color)' }}>
          <tbody className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
            <tr><th scope="row" className="p-3">{travelLabels.type[locale]}</th><td className="p-3">{practical.kind}</td></tr>
            <tr><th scope="row" className="p-3">{address}</th><td className="p-3">{place.address}, Kraków</td></tr>
            <tr><th scope="row" className="p-3">{hoursHeading}</th><td className="p-3">{practical.schedule}</td></tr>
            <tr><th scope="row" className="p-3">{travelLabels.tickets[locale]}</th><td className="p-3">{practical.admission}</td></tr>
            <tr><th scope="row" className="p-3">{travelLabels.transport[locale]}</th><td className="p-3"><a className="underline" href={stopUrl}>{place.stop}</a></td></tr>
            {manager && <tr><th scope="row" className="p-3">{operator}</th><td className="p-3">{manager.name}</td></tr>}
            {rating && <tr><th scope="row" className="p-3">{reviews}</th><td className="p-3"><a className="underline" href={rating.url}>{ratingPlatform} · {score}</a></td></tr>}
          </tbody>
        </table>
      </section>
      <section id="visit">
        <h2 className="mb-2 font-display text-2xl font-semibold">{content.visit}</h2>
        <dl className="mt-3 space-y-3">
          <div><dt className="font-semibold">{hoursHeading}</dt><dd>{practical.schedule}</dd></div>
          <div><dt className="font-semibold">{travelLabels.tickets[locale]}</dt><dd>{practical.admission}</dd></div>
        </dl>
        {accessNote && (
          <p className="mt-3">{accessNote.text[locale]}{' '}
            <a className="underline" href={accessNote.source}>{travelLabels.reference[locale]}</a>
          </p>
        )}
        {slug === 'kosciuszko-mound' && (
          <p className="mt-3"><a className="underline" href={moundHours}>{hoursHeading}</a></p>
        )}
        {visitorSource && <a className="mt-3 inline-block underline" href={visitorSource}>{visitorSource.includes('.wikipedia.org/') ? travelLabels.reference[locale] : travelLabels.source[locale]}</a>}
      </section>
      <section>
        <h2 className="mb-2 font-display text-2xl font-semibold">{travelLabels.transport[locale]}</h2>
        {guide && <p className="mb-3">{guide.transport}</p>}
        {slug === 'liban-quarry'
          ? <p>{practical.notice}</p>
          : <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline" href={stopUrl}>{place.stop}</a>
            <a className="underline" href={transitUrl}>{transit} · {name}</a>
          </div>}
      </section>
      <section>
        <h2 className="mb-2 font-display text-2xl font-semibold" id="highlights">{travelLabels.highlights[locale]}</h2>
        <p>{editorial.history}</p>
        {guide && <p className="mt-3">{guide.architecture}</p>}
      </section>
      <section>
        <h2 className="mb-2 font-display text-2xl font-semibold">{route}</h2>
        <ol className="ml-5 list-decimal space-y-2">
          {guide ? guide.steps.map(step => <li key={step}>{step}</li>) : (<>
            <li>{slug === 'liban-quarry'
              ? <a className="underline" href="#visit">{content.visit} · {name}</a>
              : <a className="underline" href={transitUrl}>{place.stop} · {place.address}, Kraków</a>}
            </li>
            <li><a className="underline" href="#highlights">{travelLabels.highlights[locale]} · {name}</a></li>
            {next && (
              <li>
                <a className="underline" href={nextHref}>{next.names[locale]}</a>
                {walkingUrl && <> · <a className="underline" href={walkingUrl}>{walk}</a></>}
              </li>
            )}
          </>)}
        </ol>
        {guide && next && walkingUrl && <a className="mt-3 inline-block underline" href={walkingUrl}>{walk} · {next.names[locale]}</a>}
      </section>
      <section>
        <h2 className="mb-2 font-display text-2xl font-semibold">{travelLabels.notice[locale]}</h2>
        <p>{practical.notice}</p>
      </section>
      <section id="photos">
        <h2 className="mb-2 font-display text-2xl font-semibold">{content.photography}</h2>
        <p>{editorial.photoTip}</p>
        {guide && <p className="mt-3">{guide.photos}</p>}
        {media && (
          <figure className="mt-4">
            <img className="max-h-[28rem] w-full rounded-xl object-contain" src={media.image} alt={media.caption[locale]} loading="lazy" />
            <figcaption className="mt-2 text-sm"><a className="underline" href={media.photoSource}>{media.caption[locale]}</a></figcaption>
          </figure>
        )}
      </section>
      <section>
        <h2 className="mb-2 font-display text-2xl font-semibold">{travelLabels.stay[locale]}</h2>
        <p>{practical.stay}</p>
      </section>
      <section>
        <h2 className="mb-2 font-display text-2xl font-semibold">{reviews}</h2>
        {rating && <p className="mb-2"><a className="underline" href={rating.url}>{ratingPlatform} · {score}</a> · {formatReviewDate(locale)}</p>}
        <a className="underline" href={map}>{travelLabels.reviews[locale]} · {name}</a>
      </section>
      <section id="directions">
        <h2 className="mb-2 font-display text-2xl font-semibold">{directions}</h2>
        <p>{place.address}, Kraków</p>
        <a className="underline" href={map}>{content.map} · {name}</a>
      </section>
      <section>
        <h2 className="mb-3 font-display text-2xl font-semibold">{faq}</h2>
        <dl className="space-y-4">
          <div><dt className="font-semibold">{mapQuestion}</dt><dd>{place.names.pl}, {place.address}, Kraków</dd></div>
          <div><dt className="font-semibold">{transportQuestion}</dt><dd>{slug === 'liban-quarry' ? place.stop : <a className="underline" href={transitUrl}>{transit} · {place.stop}</a>}</dd></div>
          {next && <div><dt className="font-semibold">{nextQuestion}</dt><dd><a className="underline" href={nextHref}>{next.names[locale]}</a></dd></div>}
          {guide?.faq.map(([question, answer]) => <div key={question}><dt className="font-semibold">{question}</dt><dd>{answer}</dd></div>)}
          {specificQuestion && <div><dt className="font-semibold">{specificQuestion.question[locale]}</dt><dd>{specificQuestion.answer[locale]}</dd></div>}
          <div><dt className="font-semibold">{travelLabels.bookingQuestion[locale]}</dt><dd>{practical.schedule} {practical.admission}</dd></div>
          <div><dt className="font-semibold">{travelLabels.noticeQuestion[locale]}</dt><dd>{practical.notice}</dd></div>
          <div><dt className="font-semibold">{content.photoQuestion}</dt><dd>{editorial.photoTip}</dd></div>
          <div><dt className="font-semibold">{content.historyQuestion}</dt><dd><a className="underline" href="#highlights">{travelLabels.highlights[locale]} · {name}</a></dd></div>
        </dl>
      </section>
      {zwierzyniecStops.some(stop => stop.slug === slug) && (
        <a className="block underline" href={`/${locale}${zwierzyniecPath}`}>{zwierzyniecTitle[locale]}</a>
      )}
      {related && <a className="block underline" href={`/${locale}/nearby/${related.slug}`}>{related.names[locale]}</a>}
      <a className="inline-block underline" href={`/${locale}/nearby`}>{more}</a>
    </article>
  );
}

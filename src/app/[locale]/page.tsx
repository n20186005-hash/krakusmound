import { HomeSchema, homeMetadata } from '@/components/HomeSchema';
import { setRequestLocale } from 'next-intl/server';
import { labels, places } from '@/data/nearby';
import { editorialLabels } from '@/data/nearby-editorial';
import { zwierzyniecPath, zwierzyniecTitle } from '@/data/zwierzyniec-route';
import type { Locale } from '@/i18n/routing';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import InfoSection from '@/components/InfoSection';
import StoriesSection from '@/components/StoriesSection';
import RouteSection from '@/components/RouteSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import HotelsSection from '@/components/HotelsSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FAQSection from '@/components/FAQSection';
import SourcesSection from '@/components/SourcesSection';
import WeatherSection from '@/components/WeatherSection';
import MapEmbed from '@/components/MapEmbed';
import Footer from '@/components/Footer';

export const generateMetadata = homeMetadata;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = locale as Locale;
  const featured = ['bednarski-park', 'eagle-pharmacy', 'bernatek-footbridge', 'old-synagogue', 'manggha', 'wawel-royal-castle', 'salwator-church', 'kosciuszko-mound'];

  return (
    <>
      <HomeSchema locale={locale} />
      <Header />
      <main>
        <Hero />
        <Intro />
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <InfoSection />
        <StoriesSection />
        <RouteSection />
        <PhotoSpotsSection />
        <HotelsSection />
        <FacilitiesSection />
        <Gallery />
        <Reviews />
        <FAQSection />
        <WeatherSection />
        <MapEmbed />
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6" aria-labelledby="nearby-heading">
          <h2 id="nearby-heading" className="font-display text-3xl font-bold">{editorialLabels[lang].home}</h2>
          <p className="mt-3">{labels[lang][1]}</p>
          <ul className="my-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {places.filter(place => featured.includes(place.slug)).map(place => (
              <li key={place.slug} className="rounded-lg border p-4" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
                <a href={`/${locale}/nearby/${place.slug}`} className="font-semibold underline">{place.names[lang]}</a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={`/${locale}${zwierzyniecPath}`} className="font-semibold underline">{zwierzyniecTitle[lang]}</a>
            <a href={`/${locale}/nearby`} className="font-semibold underline">{labels[lang][10]}</a>
          </div>
        </section>
        <SourcesSection />
      </main>
      <Footer />
    </>
  );
}

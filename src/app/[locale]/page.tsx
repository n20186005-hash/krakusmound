import { HomeSchema, homeMetadata } from '@/components/HomeSchema';
import { setRequestLocale } from 'next-intl/server';
import { labels } from '@/data/nearby';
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
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <a href={`/${locale}/nearby`} className="font-display text-xl font-semibold underline">
            {labels[locale as Locale][0]}
          </a>
        </section>
        <SourcesSection />
      </main>
      <Footer />
    </>
  );
}

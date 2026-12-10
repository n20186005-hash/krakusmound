import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { setRequestLocale } from 'next-intl/server';

export default async function NearbyLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header solid />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6">{children}</main>
      <Footer />
    </>
  );
}

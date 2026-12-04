import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NearbyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header solid />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6">{children}</main>
      <Footer />
    </>
  );
}

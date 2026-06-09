import { PillNav } from '@/components/PillNav';
import { Hero } from '@/components/Hero';
import { MoreSections } from '@/components/MoreSections';
import { Footer } from '@/components/Footer';

export default function PortfolioPhotographerPage() {
  return (
    <>
      <PillNav />
      <main className="flex-1" style={{ background: 'var(--bg)' }}>
        <div className="relative">
          <Hero />
          <MoreSections />
        </div>
      </main>
      <Footer />
    </>
  );
}

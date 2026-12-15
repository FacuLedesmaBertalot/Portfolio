import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { SkipLink } from '@/components/layout/SkipLink';
import { Hero } from '@/sections/hero/Hero';

export default function App() {
  return (
    <div id="top" className="flex min-h-svh flex-col">
      <SkipLink />
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
      </main>
      <Footer />
    </div>
  );
}

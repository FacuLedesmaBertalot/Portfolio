import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { SkipLink } from '@/components/layout/SkipLink';
import { SceneRunway } from '@/components/scene/relay/SceneRunway';
import { SceneStage } from '@/components/scene/relay/SceneStage';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';
import { useSmoothScroll } from '@/hooks/motion/useSmoothScroll';
import { About } from '@/sections/about/About';
import { Hero } from '@/sections/hero/Hero';
import { Projects } from '@/sections/projects/Projects';
import { Stack } from '@/sections/stack/Stack';

export default function App() {
  useSmoothScroll(!usePrefersReducedMotion());

  return (
    <div id="top" className="isolate flex min-h-svh flex-col">
      <SkipLink />
      <Navbar />
      <SceneStage>
        <main id="main" className="flex-1">
          <Hero />
          <SceneRunway />
          <About />
          <SceneRunway />
          <Stack />
          <SceneRunway />
          <Projects />
        </main>
      </SceneStage>
      <Footer />
    </div>
  );
}

import { SceneRunway } from '@/components/scene/relay/SceneRunway';
import { SceneStage } from '@/components/scene/relay/SceneStage';
import { useHomeScroll } from '@/hooks/layout/useHomeScroll';
import { About } from '@/sections/about/About';
import { Certificates } from '@/sections/certificates/Certificates';
import { Contact } from '@/sections/contact/Contact';
import { Hero } from '@/sections/hero/Hero';
import { Projects } from '@/sections/projects/Projects';
import { Stack } from '@/sections/stack/Stack';

export function HomePage() {
  useHomeScroll();

  return (
    <SceneStage>
      <main id="main" className="flex-1">
        <Hero />
        <SceneRunway />
        <About />
        <SceneRunway />
        <Stack />
        <SceneRunway />
        <Projects />
        <SceneRunway />
        <Certificates />
        <SceneRunway />
        <Contact />
      </main>
    </SceneStage>
  );
}

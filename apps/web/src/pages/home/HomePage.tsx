import { SceneStage } from '@/components/scene/relay/SceneStage';
import { useAnchorFade } from '@/hooks/layout/useAnchorFade';
import { useBelowFold } from '@/hooks/layout/useBelowFold';
import { useHomeScroll } from '@/hooks/layout/useHomeScroll';
import { HomeSections } from '@/pages/home/HomeSections';
import { Hero } from '@/sections/hero/Hero';

export function HomePage() {
  useHomeScroll();
  useAnchorFade();
  const belowFold = useBelowFold();

  return (
    <SceneStage>
      <main id="main" className="flex-1">
        <Hero />
        {belowFold && <HomeSections />}
      </main>
    </SceneStage>
  );
}

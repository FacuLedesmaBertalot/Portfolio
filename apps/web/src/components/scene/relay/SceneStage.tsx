import { useMemo, useState, type ReactNode } from 'react';
import { scenePlaces, type PlaceFrame, type ScenePlaceEntry } from '@/data/scene/places';
import { usePageVisible } from '@/hooks/motion/usePageVisible';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';
import { useSceneRelay } from '@/hooks/motion/useSceneRelay';
import { SceneStageContext, type SceneStageValue } from '@/hooks/scene/sceneStageContext';
import { useSceneWarmup } from '@/hooks/scene/useSceneWarmup';

function frameClass(frame: PlaceFrame): string {
  switch (frame) {
    case 'section':
      return 'absolute inset-x-0 bottom-0 h-full';
    case 'stage':
      return 'absolute inset-0';
  }
}

interface SceneStageProps {
  children: ReactNode;
  places?: readonly ScenePlaceEntry[];
}

export function SceneStage({ children, places = scenePlaces }: Readonly<SceneStageProps>) {
  const [stage, setStage] = useState<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const pageVisible = usePageVisible();
  useSceneRelay(stage, reduced ? 'fade' : 'depth');
  const warmed = useSceneWarmup(places);

  const value = useMemo<SceneStageValue>(
    () => ({ stage, places, warmed }),
    [stage, places, warmed],
  );

  return (
    <SceneStageContext value={value}>
      <div
        ref={setStage}
        aria-hidden="true"
        data-running={pageVisible}
        className="group pointer-events-none fixed inset-x-0 top-16 bottom-0 -z-10 overflow-hidden"
      >
        {places.map((place) => (
          <div
            key={place.id}
            data-place={place.id}
            data-section={place.section}
            data-follow={place.frame}
            data-covers={place.covers}
            className={frameClass(place.frame)}
          />
        ))}
      </div>
      {children}
    </SceneStageContext>
  );
}

import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { scenePlaces, type PlaceFrame } from '@/data/scene/places';
import { usePageVisible } from '@/hooks/motion/usePageVisible';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';
import { useSceneRelay } from '@/hooks/motion/useSceneRelay';
import { SceneStageContext, type SceneStageValue } from '@/hooks/scene/sceneStageContext';

// El marco de cada lugar dentro del escenario (ver `PlaceFrame`).
function frameClass(frame: PlaceFrame): string {
  switch (frame) {
    case 'section':
      return 'absolute inset-x-0 bottom-0 h-full';
    case 'stage':
      return 'absolute inset-0';
  }
}

/**
 * El escenario del fondo: fijo detrás de toda la página, debajo de la navbar, con un marco por
 * lugar (en el orden de `scenePlaces`). Cada sección monta su escena en su marco con
 * `ScenePlace` y la cámara la recorre con el scroll (`useSceneRelay`).
 */
export function SceneStage({ children }: Readonly<{ children: ReactNode }>) {
  const [stage, setStage] = useState<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const pageVisible = usePageVisible();
  useSceneRelay(stage, reduced ? 'fade' : 'depth');

  const togglePaused = useCallback(() => {
    setPaused((value) => !value);
  }, []);
  const value = useMemo<SceneStageValue>(
    () => ({ stage, paused, togglePaused }),
    [stage, paused, togglePaused],
  );

  return (
    <SceneStageContext value={value}>
      <div
        ref={setStage}
        aria-hidden="true"
        data-running={!paused && pageVisible}
        className="group pointer-events-none fixed inset-x-0 top-16 bottom-0 -z-10 overflow-hidden"
      >
        {scenePlaces.map((place) => (
          <div
            key={place.id}
            data-place={place.id}
            data-section={place.section}
            data-follow={place.frame}
            className={frameClass(place.frame)}
          />
        ))}
      </div>
      {children}
    </SceneStageContext>
  );
}

import { useMemo, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { ScenePlaceId } from '@/data/scene/places';
import { useNearViewport } from '@/hooks/scene/useNearViewport';
import { useSceneStage } from '@/hooks/scene/sceneStageContext';

interface ScenePlaceProps {
  id: ScenePlaceId;
  children: ReactNode;
}

export function ScenePlace({ id, children }: Readonly<ScenePlaceProps>) {
  const { stage, places, warmed } = useSceneStage();
  const index = places.findIndex((place) => place.id === id);
  const near = useNearViewport(places[index]?.section);
  const mounted = index === 0 || near || warmed.has(id);
  const slot = useMemo(
    () => stage?.querySelector<HTMLElement>(`[data-place="${id}"]`) ?? null,
    [stage, id],
  );
  return slot && mounted ? createPortal(children, slot) : null;
}

import { useMemo, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { ScenePlaceId } from '@/data/scene/places';
import { useSceneStage } from '@/hooks/scene/sceneStageContext';

interface ScenePlaceProps {
  id: ScenePlaceId;
  children: ReactNode;
}

export function ScenePlace({ id, children }: Readonly<ScenePlaceProps>) {
  const { stage } = useSceneStage();
  const slot = useMemo(
    () => stage?.querySelector<HTMLElement>(`[data-place="${id}"]`) ?? null,
    [stage, id],
  );
  return slot ? createPortal(children, slot) : null;
}

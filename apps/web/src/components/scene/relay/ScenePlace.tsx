import { useMemo, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { ScenePlaceId } from '@/data/scene/places';
import { useSceneStage } from '@/hooks/scene/sceneStageContext';

interface ScenePlaceProps {
  id: ScenePlaceId;
  children: ReactNode;
}

/**
 * Monta la escena de una sección en su marco del escenario. La escena sigue siendo de la
 * sección (su estado, sus props), pero se pinta detrás de toda la página, donde la cámara la
 * recorre. Dentro, cada capa declara su profundidad con `relayDepth` o `relayStill`.
 */
export function ScenePlace({ id, children }: Readonly<ScenePlaceProps>) {
  const { stage } = useSceneStage();
  const slot = useMemo(
    () => stage?.querySelector<HTMLElement>(`[data-place="${id}"]`) ?? null,
    [stage, id],
  );
  return slot ? createPortal(children, slot) : null;
}

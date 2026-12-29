import { createContext, useContext } from 'react';
import type { ScenePlaceEntry } from '@/data/scene/places';

export interface SceneStageValue {
  stage: HTMLElement | null;
  places: readonly ScenePlaceEntry[];
  warmed: ReadonlySet<string>;
  still: boolean;
}

export const SceneStageContext = createContext<SceneStageValue | null>(null);

export function useSceneStage(): SceneStageValue {
  const value = useContext(SceneStageContext);
  if (!value) throw new Error('useSceneStage va dentro de <SceneStage>');
  return value;
}

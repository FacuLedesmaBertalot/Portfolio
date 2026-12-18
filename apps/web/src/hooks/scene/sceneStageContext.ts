import { createContext, useContext } from 'react';

export interface SceneStageValue {
  stage: HTMLElement | null;
}

export const SceneStageContext = createContext<SceneStageValue | null>(null);

export function useSceneStage(): SceneStageValue {
  const value = useContext(SceneStageContext);
  if (!value) throw new Error('useSceneStage va dentro de <SceneStage>');
  return value;
}

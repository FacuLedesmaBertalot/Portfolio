import { createContext, useContext } from 'react';

export interface SceneStageValue {
  stage: HTMLElement | null;
  paused: boolean;
  togglePaused: () => void;
}

export const SceneStageContext = createContext<SceneStageValue | null>(null);

export function useSceneStage(): SceneStageValue {
  const value = useContext(SceneStageContext);
  if (!value) throw new Error('useSceneStage va dentro de <SceneStage>');
  return value;
}

export function useSceneryMotion(): Pick<SceneStageValue, 'paused' | 'togglePaused'> {
  const { paused, togglePaused } = useSceneStage();
  return { paused, togglePaused };
}

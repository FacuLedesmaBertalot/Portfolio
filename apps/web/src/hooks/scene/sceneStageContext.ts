import { createContext, useContext } from 'react';

export interface SceneStageValue {
  /** El escenario fijo detrás de la página, donde cada sección monta su escena. */
  stage: HTMLElement | null;
  /** El botón de pausa de cualquier sección congela todo el fondo (ver `useSceneryMotion`). */
  paused: boolean;
  togglePaused: () => void;
}

export const SceneStageContext = createContext<SceneStageValue | null>(null);

export function useSceneStage(): SceneStageValue {
  const value = useContext(SceneStageContext);
  if (!value) throw new Error('useSceneStage va dentro de <SceneStage>');
  return value;
}

/**
 * La pausa del fondo, compartida por todas las secciones: congela las animaciones de todas las
 * escenas y el parallax del cursor. El viaje de la cámara no se pausa: lo mueve el scroll.
 */
export function useSceneryMotion(): Pick<SceneStageValue, 'paused' | 'togglePaused'> {
  const { paused, togglePaused } = useSceneStage();
  return { paused, togglePaused };
}

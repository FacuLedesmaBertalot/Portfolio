import type { ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import { MemoryRouter } from 'react-router';
import { SceneStageContext } from '@/hooks/scene/sceneStageContext';
import i18n from '@/lib/i18n';

const emptyStage = { stage: null, places: [], warmed: new Set<string>(), still: false };

export function TestProviders({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <I18nextProvider i18n={i18n}>
      <MemoryRouter>
        <SceneStageContext value={emptyStage}>{children}</SceneStageContext>
      </MemoryRouter>
    </I18nextProvider>
  );
}

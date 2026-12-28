import { useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { useDeal } from '@/hooks/projects/useDeal';
import { useDeck } from '@/hooks/projects/useDeck';
import { useDeckDrag } from '@/hooks/projects/useDeckDrag';
import { useDeckKeys } from '@/hooks/projects/useDeckKeys';
import { focusRing } from '@/lib/ui/focusRing';
import { cx } from '@/lib/ui/cx';
import { DeckCard } from '@/sections/projects/DeckCard';
import { DeckControls } from '@/sections/projects/DeckControls';
import { DeckEmpty } from '@/sections/projects/DeckEmpty';
import type { Project } from '@/types/projects';

interface ProjectDeckProps {
  projects: readonly Project[];
  onClear: () => void;
}

export function ProjectDeck({ projects, onClear }: Readonly<ProjectDeckProps>) {
  const { t } = useTranslation('projects');
  const localized = useLocalized();
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const { index, show } = useDeck(projects);
  const { phase, finish } = useDeal(rootRef);

  const showCard = useCallback(
    (next: number) => {
      finish();
      show(next);
    },
    [finish, show],
  );
  const step = useCallback(
    (direction: -1 | 1) => {
      showCard(index + direction);
    },
    [index, showCard],
  );
  useDeckKeys(rootRef, step);
  useDeckDrag(trackRef, step);

  const active = projects.at(index);

  return (
    <div
      ref={rootRef}
      role="group"
      aria-roledescription={t('deck.roleDescription')}
      aria-label={t('deck.label')}
      tabIndex={-1}
      className={cx('space-y-6 rounded-lg', focusRing)}
    >
      <DeckEmpty
        empty={!active}
        onClear={() => {
          rootRef.current?.focus({ preventScroll: true });
          onClear();
        }}
      />
      <div className="relative overflow-x-clip py-4">
        <ul
          ref={trackRef}
          className="grid max-sm:min-h-[34rem] touch-pan-y justify-items-center sm:h-[30rem] select-none transition-[translate] duration-200 ease-out-expo data-dragging:cursor-grabbing data-dragging:transition-none"
        >
          {projects.map((project, position) => (
            <DeckCard
              key={project.id}
              project={project}
              offset={position - index}
              phase={phase}
              onSelect={() => {
                showCard(position);
              }}
            />
          ))}
        </ul>
        {active && (
          <DeckControls
            total={projects.length}
            index={index}
            title={localized(active.title)}
            onShow={showCard}
          />
        )}
      </div>
    </div>
  );
}

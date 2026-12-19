import { useTranslation } from 'react-i18next';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { deckSlot, type DealPhase } from '@/lib/projects/deckSlot';
import { cssVars } from '@/lib/ui/cssVars';
import { cx } from '@/lib/ui/cx';
import { ProjectCard } from '@/sections/projects/ProjectCard';
import type { Project } from '@/types/projects';

interface DeckCardProps {
  project: Project;
  offset: number;
  phase: DealPhase;
  onSelect: () => void;
}

export function DeckCard({ project, offset, phase, onSelect }: Readonly<DeckCardProps>) {
  const { t } = useTranslation('projects');
  const localized = useLocalized();
  const { visible, vars } = deckSlot(offset, phase);
  const active = offset === 0;

  return (
    <li
      style={cssVars(vars)}
      className={cx(
        'relative z-(--slot-z) w-[min(23rem,82%)] self-start translate-x-(--slot-x) scale-(--slot-scale) rounded-lg [grid-area:1/1]',
        'transition-[translate,scale,opacity,visibility] delay-(--slot-delay) duration-(--slot-duration) ease-out-expo motion-reduce:transition-none',
        active && 'shadow-raised',
        !visible && 'invisible opacity-0',
      )}
    >
      <div inert={!active}>
        <ProjectCard project={project} />
      </div>
      {!active && (
        <button
          type="button"
          tabIndex={-1}
          aria-label={t('deck.show', { title: localized(project.title) })}
          onClick={onSelect}
          className="absolute inset-0 cursor-pointer rounded-lg bg-canvas/40"
        />
      )}
    </li>
  );
}

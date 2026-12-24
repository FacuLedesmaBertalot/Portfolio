import { sectionIcons } from '@/lib/stack/sectionIcons';
import { SkillBadge } from '@/sections/stack/SkillBadge';
import type { Skill, SkillSectionId } from '@/types/skills';

interface SkillGroupProps {
  id: SkillSectionId;
  title: string;
  note?: string;
  skills: readonly Skill[];
}

export function SkillGroup({ id, title, note, skills }: Readonly<SkillGroupProps>) {
  const Icon = sectionIcons[id];
  const titleId = `stack-${id}-title`;
  return (
    <div className="space-y-3">
      <div>
        <h3 id={titleId} className="flex items-center gap-2 text-lg font-semibold text-ink">
          <Icon aria-hidden="true" className="size-4 shrink-0" />
          {title}
        </h3>
        {note ? <p className="text-sm text-ink-muted">{note}</p> : null}
      </div>
      <ul aria-labelledby={titleId} className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <SkillBadge
            key={skill.id}
            name={skill.name}
            icon={skill.icon}
            learning={skill.learning ?? false}
          />
        ))}
      </ul>
    </div>
  );
}

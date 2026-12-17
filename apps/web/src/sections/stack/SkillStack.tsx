import { CardStack } from '@/components/ui/CardStack';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { SkillGroup } from '@/sections/stack/SkillGroup';
import type { FilledSkillSection } from '@/types/skills';

export function SkillStack({ sections }: Readonly<{ sections: readonly FilledSkillSection[] }>) {
  const localize = useLocalized();
  const items = sections.map((section) => ({
    id: section.id,
    content: (
      <SkillGroup
        id={section.id}
        title={localize(section.label)}
        {...(section.note ? { note: localize(section.note) } : {})}
        skills={section.skills}
      />
    ),
  }));
  return <CardStack items={items} />;
}

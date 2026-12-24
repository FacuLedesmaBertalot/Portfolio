import { describe, expect, it } from 'vitest';
import { groupSkills } from '@/lib/stack/groupSkills';
import type { Skill, SkillSection } from '@/types/skills';

const sections: readonly SkillSection[] = [
  { id: 'tools', label: { es: 'Herramientas', en: 'Tools' } },
  { id: 'learning', label: { es: 'Aprendiendo', en: 'Learning' } },
];

const known: Skill = { id: 'git', name: 'Git', group: 'tools', icon: 'git' };
const studying: Skill = { id: 'aws', name: 'AWS', group: 'tools', icon: 'aws', learning: true };

describe('groupSkills', () => {
  it('manda una skill con learning a Aprendiendo y no a su grupo', () => {
    const [tools, learning] = groupSkills([known, studying], sections);

    expect(tools.skills).toEqual([known]);
    expect(learning.skills).toEqual([studying]);
  });

  it('deja en su grupo una skill con learning en false', () => {
    const [tools, learning] = groupSkills([{ ...studying, learning: false }], sections);

    expect(tools.skills).toHaveLength(1);
    expect(learning.skills).toHaveLength(0);
  });
});

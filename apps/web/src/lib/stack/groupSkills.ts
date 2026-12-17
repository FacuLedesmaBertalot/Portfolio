import type { FilledSkillSection, Skill, SkillSection } from '@/types/skills';

export function groupSkills(
  skills: readonly Skill[],
  sections: readonly SkillSection[],
): readonly FilledSkillSection[] {
  return sections.map((section) => ({
    ...section,
    skills: skills.filter((skill) => (skill.learning ? 'learning' : skill.group) === section.id),
  }));
}

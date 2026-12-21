import { skills, type SkillId } from '@/data/stack/skills';

const names = new Map<SkillId, string>(skills.map(({ id, name }) => [id, name]));

export function skillName(id: SkillId): string {
  return names.get(id) ?? id;
}

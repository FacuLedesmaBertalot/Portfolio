import type { Localized } from '@portfolio/shared';

export type SkillGroup = 'languages' | 'frontend' | 'backend' | 'databases' | 'tools';

export type SkillSectionId = SkillGroup | 'learning';

export interface Skill {
  id: string;
  name: string;
  group: SkillGroup;
  icon: string;
  learning?: boolean;
}

export interface SkillSection {
  id: SkillSectionId;
  label: Localized<string>;
  note?: Localized<string>;
}

export interface FilledSkillSection extends SkillSection {
  skills: readonly Skill[];
}

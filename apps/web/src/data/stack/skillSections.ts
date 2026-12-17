import type { SkillSection } from '@/types/skills';

export const skillSections: readonly SkillSection[] = [
  { id: 'languages', label: { es: 'Lenguajes', en: 'Languages' } },
  { id: 'frontend', label: { es: 'Front-End', en: 'Front-End' } },
  { id: 'backend', label: { es: 'Back-End', en: 'Back-End' } },
  { id: 'databases', label: { es: 'Databases', en: 'Databases' } },
  { id: 'tools', label: { es: 'Herramientas', en: 'Tools' } },
  {
    id: 'learning',
    label: { es: 'Aprendiendo', en: 'Learning' },
    note: { es: 'Lo que estoy estudiando hoy.', en: 'What I am studying right now.' },
  },
];

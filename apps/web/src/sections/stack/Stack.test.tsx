import { render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { skills } from '@/data/stack/skills';
import { SceneStageContext } from '@/hooks/scene/sceneStageContext';
import i18n from '@/lib/i18n';
import { Stack } from '@/sections/stack/Stack';
import type { Skill } from '@/types/skills';

const groups = {
  es: ['Lenguajes', 'Front-End', 'Back-End', 'Databases', 'Herramientas', 'Aprendiendo'],
  en: ['Languages', 'Front-End', 'Back-End', 'Databases', 'Tools', 'Learning'],
} as const;

const allSkills: readonly Skill[] = skills;
const studying = allSkills.filter((skill) => skill.learning).map((skill) => skill.name);

const namesIn = (group: string) =>
  within(screen.getByRole('list', { name: group }))
    .getAllByRole('listitem')
    .map((item) => item.textContent);

describe.each(['es', 'en'] as const)('Stack en %s', (language) => {
  beforeEach(async () => {
    await i18n.changeLanguage(language);
    render(
      <SceneStageContext value={{ stage: null, places: [], warmed: new Set() }}>
        <Stack />
      </SceneStageContext>,
    );
  });

  it('muestra los 6 grupos en orden y ninguno queda vacío', () => {
    const titles = screen.getAllByRole('heading', { level: 3 }).map((title) => title.textContent);

    expect(titles).toEqual(groups[language]);
    for (const group of groups[language]) expect(namesIn(group)).not.toHaveLength(0);
  });

  it('muestra lo que estoy aprendiendo solo en el último grupo', () => {
    const others = groups[language].slice(0, -1).flatMap(namesIn);

    expect(namesIn(groups[language][5])).toEqual(studying);
    for (const name of studying) expect(others).not.toContain(name);
  });
});

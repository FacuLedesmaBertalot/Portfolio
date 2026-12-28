import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { projects } from '@/data/projects/projects';
import { Projects } from '@/sections/projects/Projects';
import { renderWithProviders } from '@/test/renderWithProviders';
import type { Project } from '@/types/projects';

const titlesWhere = (matches: (project: Project) => boolean) =>
  projects
    .filter(matches)
    .map(({ title }) => title.es)
    .sort((a, b) => a.localeCompare(b));

const everyTitle = titlesWhere(() => true);
const withNode = titlesWhere(({ stack }) => stack.includes('Node.js'));

const deck = () => within(screen.getByRole('group', { name: 'Proyectos' }));

const shownTitles = () =>
  deck()
    .queryAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent)
    .sort((a, b) => a.localeCompare(b));

async function setup() {
  const user = userEvent.setup();
  await renderWithProviders(<Projects />);
  const search = (query: string) =>
    user.type(
      screen.getByRole('combobox', { name: 'Filtrar proyectos por tecnología' }),
      `${query}{Enter}`,
    );
  const press = (name: string) => user.click(screen.getByRole('button', { name }));
  return { search, press };
}

describe('filtros de proyectos', () => {
  it('muestra solo los de la categoría elegida', async () => {
    const { press } = await setup();
    expect(shownTitles()).toEqual(everyTitle);

    await press('Front-end');

    expect(shownTitles()).toEqual(titlesWhere(({ category }) => category === 'frontend'));
    expect(screen.getByRole('button', { name: 'Front-end' }).ariaPressed).toBe('true');
    await press('Todos');
    expect(shownTitles()).toEqual(everyTitle);
  });

  it('filtra por la tecnología escrita y deja quitarla', async () => {
    const { search, press } = await setup();

    await search('node');

    expect(shownTitles()).toEqual(withNode);
    expect(screen.getByText(`${String(withNode.length)} proyectos con Node.js`)).toBeDefined();
    await press('Quitar el filtro Node.js');
    expect(shownTitles()).toEqual(everyTitle);
  });

  it('sugiere tecnologías y filtra con la que se elige', async () => {
    const { search, press } = await setup();

    await search('rout');
    await press('React Router');

    expect(shownTitles()).toEqual(titlesWhere(({ stack }) => stack.includes('React Router')));
  });

  it('avisa que no conoce una tecnología sin tocar el mazo', async () => {
    const { search } = await setup();

    await search('cobol');

    expect(screen.getByText(/No encontré "cobol"/)).toBeDefined();
    expect(shownTitles()).toEqual(everyTitle);
  });

  it('cuando nada coincide ofrece limpiar los filtros', async () => {
    const { search, press } = await setup();

    await press('Back-end');
    await search('paypal');

    expect(screen.getByText('Ningún proyecto coincide con ese filtro.')).toBeDefined();
    expect(shownTitles()).toEqual([]);
    await press('Limpiar filtros');
    expect(shownTitles()).toEqual(everyTitle);
    expect(screen.getByRole('button', { name: 'Todos' }).ariaPressed).toBe('true');
  });
});

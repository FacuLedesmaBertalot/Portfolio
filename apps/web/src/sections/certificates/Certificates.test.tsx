import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { certificates } from '@/data/certificates/certificates';
import { Certificates } from '@/sections/certificates/Certificates';
import { renderWithProviders } from '@/test/renderWithProviders';

const newestFirst = [...certificates].sort((a, b) => b.date.localeCompare(a.date));

const shownTitles = () =>
  screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent);

describe('filtro de certificados', () => {
  it('muestra los del emisor elegido y vuelve a todos', async () => {
    const user = userEvent.setup();
    await renderWithProviders(<Certificates />);
    const fromUdemy = newestFirst.filter(({ issuer }) => issuer === 'Udemy');

    await user.click(screen.getByRole('button', { name: 'Udemy' }));

    expect(shownTitles()).toEqual(fromUdemy.map(({ title }) => title.es));
    expect(screen.getByRole('button', { name: 'Udemy' }).ariaPressed).toBe('true');
    expect(screen.getByText(/certificados? de Udemy$/)).toBeDefined();

    await user.click(screen.getByRole('button', { name: 'Todos' }));

    expect(shownTitles()).toEqual(newestFirst.map(({ title }) => title.es));
  });
});

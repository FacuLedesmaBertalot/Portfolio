import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProfilePhoto } from '@/sections/about/ProfilePhoto';
import { renderWithProviders } from '@/test/renderWithProviders';

describe('ProfilePhoto', () => {
  it.each([
    ['es', 'Retrato en acuarela de Facundo Ledesma Bertalot'],
    ['en', 'Watercolor portrait of Facundo Ledesma Bertalot'],
  ] as const)('muestra el retrato con su texto alternativo en %s', async (language, alt) => {
    await renderWithProviders(<ProfilePhoto />, language);

    expect(screen.getByRole('img', { name: alt }).getAttribute('src')).toBe('/about/portrait.webp');
  });
});

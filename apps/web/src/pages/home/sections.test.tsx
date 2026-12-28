import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { About } from '@/sections/about/About';
import { Certificates } from '@/sections/certificates/Certificates';
import { Contact } from '@/sections/contact/Contact';
import { Hero } from '@/sections/hero/Hero';
import { Projects } from '@/sections/projects/Projects';
import { Stack } from '@/sections/stack/Stack';
import { renderWithProviders } from '@/test/renderWithProviders';

const sections = [
  { Section: Hero, es: 'Facundo Ledesma Bertalot', en: 'Facundo Ledesma Bertalot' },
  { Section: About, es: 'Sobre mí', en: 'About me' },
  { Section: Stack, es: 'Stack técnico', en: 'Tech stack' },
  { Section: Projects, es: 'Proyectos', en: 'Projects' },
  { Section: Certificates, es: 'Certificados', en: 'Certificates' },
  { Section: Contact, es: 'Contacto', en: 'Contact' },
];

describe.each(['es', 'en'] as const)('secciones del home en %s', (language) => {
  it.each(sections)('$Section.name se muestra con su título', async ({ Section, ...titles }) => {
    await renderWithProviders(<Section />, language);

    expect(screen.getByRole('region', { name: titles[language] })).toBeDefined();
  });
});

import { render } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
import { ScenePlace } from '@/components/scene/relay/ScenePlace';
import { SceneStage } from '@/components/scene/relay/SceneStage';
import { PHONE_QUERY } from '@/lib/ui/phone';

beforeEach(() => {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query === PHONE_QUERY,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});

test('en celular cada sección lleva solo su imagen y no monta el relevo', () => {
  const { container } = render(
    <SceneStage>
      <section id="hero">
        <ScenePlace id="mount-doom">escena en vivo</ScenePlace>
      </section>
      <section id="about">
        <ScenePlace id="barad-dur">escena en vivo</ScenePlace>
      </section>
    </SceneStage>,
  );
  const sourcesIn = (id: string) =>
    Array.from(container.querySelectorAll(`#${id} img`), (image) => image.getAttribute('src'));

  expect(sourcesIn('hero')).toEqual(['/scenes/hero-light.webp', '/scenes/hero-dark.webp']);
  expect(sourcesIn('about')).toEqual(['/scenes/about-light.webp', '/scenes/about-dark.webp']);
  expect(container.querySelector('[data-place]')).toBeNull();
  expect(container.textContent).not.toContain('escena en vivo');
});

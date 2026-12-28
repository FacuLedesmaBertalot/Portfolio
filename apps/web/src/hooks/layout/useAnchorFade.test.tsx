import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useAnchorFade } from '@/hooks/layout/useAnchorFade';

function Page() {
  useAnchorFade();
  return (
    <>
      <a href="#contact">Contacto</a>
      <section id="contact" />
    </>
  );
}

const startViewTransition = vi.fn((update: () => void) => {
  update();
});

const clickWithSectionAt = (top: number) => {
  Object.assign(document, { startViewTransition });
  Element.prototype.scrollIntoView = vi.fn();
  const { container } = render(<Page />);
  const section = container.querySelector('section');
  if (section) section.getBoundingClientRect = () => new DOMRect(0, top, 0, 0);
  fireEvent.click(screen.getByRole('link', { name: 'Contacto' }));
};

describe('useAnchorFade', () => {
  afterEach(() => {
    startViewTransition.mockClear();
    window.history.replaceState(null, '', '/');
  });

  it('salta con un fundido a una sección lejana', () => {
    clickWithSectionAt(window.innerHeight * 6);
    expect(startViewTransition).toHaveBeenCalledOnce();
    expect(window.location.hash).toBe('#contact');
  });

  it('deja el desplazamiento del navegador a una sección cercana', () => {
    clickWithSectionAt(window.innerHeight);
    expect(startViewTransition).not.toHaveBeenCalled();
  });
});

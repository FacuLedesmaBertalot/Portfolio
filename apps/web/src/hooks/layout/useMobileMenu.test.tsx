import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useMobileMenu } from '@/hooks/layout/useMobileMenu';

function Page() {
  const { open, toggle, buttonRef } = useMobileMenu();
  return (
    <>
      <header>
        <button ref={buttonRef} type="button" aria-expanded={open} onClick={toggle}>
          Menú
        </button>
        {open && <a href="#about">Sobre mí</a>}
      </header>
      <button type="button">Ver proyectos</button>
    </>
  );
}

function openMenu() {
  render(<Page />);
  const toggle = screen.getByRole('button', { name: 'Menú' });
  fireEvent.click(toggle);
  return toggle;
}

const focus = (name: string, role: 'button' | 'link') => {
  act(() => {
    screen.getByRole(role, { name }).focus();
  });
};

describe('useMobileMenu', () => {
  it('sigue abierto mientras el foco está en la barra', () => {
    const toggle = openMenu();
    focus('Sobre mí', 'link');
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
  });

  it('se cierra cuando el foco sale de la barra', () => {
    const toggle = openMenu();
    focus('Ver proyectos', 'button');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });
});

import { fireEvent, render, screen } from '@testing-library/react';
import { Link, MemoryRouter, Route, Routes, useNavigate } from 'react-router';
import { describe, expect, it } from 'vitest';
import { useRouteFocus } from '@/hooks/layout/useRouteFocus';

function Home() {
  return (
    <main>
      <h1>Inicio</h1>
      <h2 id="projects-title">Proyectos</h2>
      <Link to="/es/projects/smg">Ver detalles</Link>
    </main>
  );
}

function Detail() {
  const navigate = useNavigate();
  return (
    <main>
      <h1>SMG</h1>
      <button type="button" onClick={() => void navigate(-1)}>
        Volver
      </button>
    </main>
  );
}

function Site() {
  useRouteFocus();
  return (
    <Routes>
      <Route path="/es" element={<Home />} />
      <Route path="/es/projects/smg" element={<Detail />} />
    </Routes>
  );
}

const renderSite = () =>
  render(
    <MemoryRouter initialEntries={['/es']}>
      <Site />
    </MemoryRouter>,
  );

const heading = (name: string) => screen.getByRole('heading', { name });

describe('useRouteFocus', () => {
  it('no mueve el foco en la primera carga', () => {
    renderSite();
    expect(document.activeElement).toBe(document.body);
  });

  it('lleva el foco al título del detalle y, al volver, a Proyectos', () => {
    renderSite();
    fireEvent.click(screen.getByRole('link', { name: 'Ver detalles' }));
    expect(document.activeElement).toBe(heading('SMG'));
    fireEvent.click(screen.getByRole('button', { name: 'Volver' }));
    expect(document.activeElement).toBe(heading('Proyectos'));
  });
});

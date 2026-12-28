import { act, render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useHomeScroll } from '@/hooks/layout/useHomeScroll';

function Home() {
  useHomeScroll();
  return <section id="contact" />;
}

const scrollIntoView = vi.fn();

const renderAt = (path: string) => {
  const router = createMemoryRouter([{ path: '/es', element: <Home /> }], {
    initialEntries: [path],
  });
  render(<RouterProvider router={router} />);
  return router;
};

const nextFrame = () => act(() => new Promise((resolve) => requestAnimationFrame(resolve)));

describe('useHomeScroll', () => {
  beforeEach(() => {
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    scrollIntoView.mockReset();
  });

  it('posiciona la sección al entrar con un ancla', async () => {
    renderAt('/es#contact');
    await nextFrame();
    expect(scrollIntoView).toHaveBeenCalledOnce();
  });

  it('deja el desplazamiento al navegador al elegir una sección estando en el inicio', async () => {
    const router = renderAt('/es');
    await act(() => router.navigate('/es#contact'));
    await nextFrame();
    await act(() => router.navigate('/es#projects'));
    await nextFrame();
    scrollIntoView.mockReset();
    await act(() => router.navigate(-1));
    await nextFrame();
    expect(router.state.historyAction).toBe('POP');
    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});

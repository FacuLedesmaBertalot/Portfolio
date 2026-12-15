import { useEffect, useState } from 'react';

/**
 * Devuelve el id de la sección que cruza la mitad de la pantalla, o `null` si ninguna
 * (por ejemplo, mientras se ve el hero). Los ids que todavía no existen en el DOM se ignoran.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    // La franja observada es una línea al 50% de la altura del viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) setActiveId(target.id);
          else setActiveId((current) => (current === target.id ? null : current));
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );

    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => {
      observer.disconnect();
    };
  }, [ids]);

  return activeId;
}

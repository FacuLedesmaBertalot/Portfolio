import { useEffect, useState } from 'react';

export function useActiveSection(ids: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) setActiveId(target.id);
          else setActiveId((current) => (current === target.id ? null : current));
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );

    const watch = () => {
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element) observer.observe(element);
      }
    };
    watch();
    const added = new MutationObserver(watch);
    const main = document.getElementById('main');
    if (main) added.observe(main, { childList: true });
    return () => {
      added.disconnect();
      observer.disconnect();
    };
  }, [ids]);

  return activeId;
}

import { startTransition, useEffect, useMemo, useState } from 'react';
import type { ScenePlaceEntry } from '@/data/scene/places';
import { onFirstIntent, whenIdle } from '@/lib/scene/warmup';

export function useSceneWarmup(places: readonly ScenePlaceEntry[]): ReadonlySet<string> {
  const [wanted, setWanted] = useState(false);
  const [count, setCount] = useState(0);
  const deferred = useMemo(() => places.slice(1), [places]);

  useEffect(() => {
    if (wanted) return;
    return onFirstIntent(() => {
      setWanted(true);
    });
  }, [wanted]);

  useEffect(() => {
    if (!wanted || count >= deferred.length) return;
    let cancel: () => void;
    const step = () => {
      if (!document.getElementById(deferred[count].section)) {
        cancel = whenIdle(step);
        return;
      }
      startTransition(() => {
        setCount((current) => current + 1);
      });
    };
    cancel = whenIdle(step);
    return () => {
      cancel();
    };
  }, [wanted, count, deferred]);

  return useMemo(
    () => new Set(deferred.slice(0, count).map((place) => place.id)),
    [deferred, count],
  );
}

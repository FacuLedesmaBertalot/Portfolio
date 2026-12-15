import { useCallback, useEffect, useRef, useState } from 'react';
import {
  applyTheme,
  getDarkSchemeQuery,
  getSystemTheme,
  readStoredTheme,
  resolveTheme,
  storeTheme,
  THEME_STORAGE_KEY,
  type Theme,
} from '@/lib/theme';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(resolveTheme);
  const hasChosen = useRef(false);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const query = getDarkSchemeQuery();
    const onSystemChange = () => {
      if (hasChosen.current || readStoredTheme() !== null) return;
      setTheme(getSystemTheme());
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== THEME_STORAGE_KEY) return;
      setTheme(resolveTheme());
    };
    query.addEventListener('change', onSystemChange);
    window.addEventListener('storage', onStorage);
    return () => {
      query.removeEventListener('change', onSystemChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggle = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    hasChosen.current = true;
    storeTheme(next);
    setTheme(next);
  }, [theme]);

  return { theme, toggle };
}

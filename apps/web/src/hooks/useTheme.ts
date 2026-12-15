import { useCallback, useEffect, useState } from 'react';
import {
  applyTheme,
  getAppliedTheme,
  getDarkSchemeQuery,
  getSystemTheme,
  readStoredTheme,
  storeTheme,
  type Theme,
} from '@/lib/theme';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getAppliedTheme);

  useEffect(() => {
    const query = getDarkSchemeQuery();
    const onSystemChange = () => {
      if (readStoredTheme() !== null) return;
      const next = getSystemTheme();
      applyTheme(next);
      setTheme(next);
    };
    query.addEventListener('change', onSystemChange);
    return () => {
      query.removeEventListener('change', onSystemChange);
    };
  }, []);

  const toggle = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    storeTheme(next);
    setTheme(next);
  }, [theme]);

  return { theme, toggle };
}

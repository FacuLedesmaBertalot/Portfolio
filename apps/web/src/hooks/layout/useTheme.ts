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

/**
 * Tema claro/oscuro. El estado es la fuente de verdad y un efecto deja la clase `dark` del
 * <html> en sincronía: `public/theme-init.js` la aplica antes de pintar y, si ese script no
 * llegó a correr, este hook la corrige al montar.
 *
 * - Sin elección del usuario, sigue al sistema; al elegir, su decisión gana.
 * - Con el storage bloqueado la elección vale solo para esta visita (`hasChosen`).
 * - Si otra pestaña cambia el tema, esta lo recibe por el evento `storage`.
 */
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
      // `key` es null cuando se vacía el storage entero.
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

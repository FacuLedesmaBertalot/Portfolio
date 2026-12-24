import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { inLanguage } from '@/lib/routing/languagePaths';
import { readRouteState, type RouteState } from '@/lib/routing/routeState';
import type { Language } from '@/locales';

export function useChangeLanguage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { pathname, search, hash } = location;
  const state: unknown = location.state;

  return useCallback(
    (language: Language) => {
      const kept: RouteState = { ...readRouteState(state), keepScroll: true };
      const to = { pathname: inLanguage(pathname, language), search, hash };
      void navigate(to, { replace: true, state: kept });
    },
    [navigate, pathname, search, hash, state],
  );
}

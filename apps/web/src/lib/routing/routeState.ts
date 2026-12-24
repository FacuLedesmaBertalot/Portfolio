import type { Language } from '@/locales';

export interface RouteState {
  fromHome?: Language;
  keepScroll?: boolean;
}

export const readRouteState = (state: unknown): RouteState => (state as RouteState | null) ?? {};

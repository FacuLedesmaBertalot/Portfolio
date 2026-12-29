import { useSyncExternalStore } from 'react';
import { getDocumentTheme, watchDocumentTheme } from '@/lib/theme';

export function useDocumentTheme() {
  return useSyncExternalStore(watchDocumentTheme, getDocumentTheme);
}

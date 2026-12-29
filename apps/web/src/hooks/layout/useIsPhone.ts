import { useMediaQuery } from '@/hooks/layout/useMediaQuery';
import { PHONE_QUERY } from '@/lib/ui/phone';

export function useIsPhone(): boolean {
  return useMediaQuery(PHONE_QUERY);
}

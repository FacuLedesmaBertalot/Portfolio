import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router';
import { focusHeading } from '@/lib/routing/focusHeading';
import { pathWithoutLanguage } from '@/lib/routing/languagePaths';

export function useRouteFocus() {
  const { pathname, hash } = useLocation();
  const type: string = useNavigationType();
  const page = pathWithoutLanguage(pathname);
  const previous = useRef(page);

  useEffect(() => {
    const from = previous.current;
    if (from === page) return;
    previous.current = page;
    const returning = type === 'POP' && from.startsWith('/projects/');
    focusHeading(hash.slice(1) || (returning ? 'projects' : ''));
  }, [page, hash, type]);
}

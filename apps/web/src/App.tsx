import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { SkipLink } from '@/components/layout/SkipLink';
import { useIsPhone } from '@/hooks/layout/useIsPhone';
import { useRouteFocus } from '@/hooks/layout/useRouteFocus';
import { usePrefersReducedMotion } from '@/hooks/motion/usePrefersReducedMotion';
import { useSmoothScroll } from '@/hooks/motion/useSmoothScroll';
import { useDocumentHead } from '@/hooks/seo/useDocumentHead';
import { endInitialLoad } from '@/lib/routing/initialLoad';
import { pathWithoutLanguage } from '@/lib/routing/languagePaths';

export default function App() {
  const { pathname } = useLocation();
  const reduced = usePrefersReducedMotion();
  const phone = useIsPhone();
  useSmoothScroll(!reduced && !phone);
  useDocumentHead();
  useRouteFocus();
  useEffect(endInitialLoad, []);

  return (
    <div id="top" className="isolate flex min-h-svh flex-col">
      <SkipLink />
      <Navbar key={pathWithoutLanguage(pathname)} />
      <Outlet />
      <Footer />
    </div>
  );
}

import { useTranslation } from 'react-i18next';
import { navSections } from '@/data/navigation';
import { cx } from '@/lib/cx';

export type NavLinksLayout = 'bar' | 'stack';

const listClasses: Record<NavLinksLayout, string> = {
  bar: 'flex items-center gap-1',
  stack: 'flex flex-col gap-1',
};

const linkClasses =
  'relative flex min-h-11 items-center rounded-md px-3 text-base text-ink-muted ' +
  'transition-colors duration-150 hover:text-ink focus-visible:outline-none ' +
  'focus-visible:ring-2 focus-visible:ring-focus aria-[current=true]:font-medium ' +
  'aria-[current=true]:text-ink';

// La sección activa lleva una barra además del color: no se comunica solo con color.
const indicatorClasses =
  'after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full ' +
  'after:bg-primary after:opacity-0 aria-[current=true]:after:opacity-100';

interface NavLinksProps {
  layout: NavLinksLayout;
  activeId: string | null;
  onNavigate?: () => void;
}

export function NavLinks({ layout, activeId, onNavigate }: Readonly<NavLinksProps>) {
  const { t } = useTranslation('nav');

  return (
    <ul className={cx(listClasses[layout])}>
      {navSections.map((id) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={activeId === id ? 'true' : undefined}
            onClick={onNavigate}
            className={cx(linkClasses, indicatorClasses)}
          >
            {t(id)}
          </a>
        </li>
      ))}
    </ul>
  );
}

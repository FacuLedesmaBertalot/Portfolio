import { Download } from 'lucide-react';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';

const LINK =
  'group inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm text-ink-muted ' +
  'transition-colors duration-150 hover:text-ink';

const UNDERLINE =
  'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] ' +
  'bg-no-repeat pb-0.5 transition-[background-size] duration-200 ease-out-expo ' +
  'group-hover:bg-[length:100%_1px] motion-reduce:transition-none';

interface CvTextLinkProps {
  href: string;
  label: string;
  download: boolean;
  className?: string;
  onClick?: () => void;
}

export function CvTextLink({
  href,
  label,
  download,
  className,
  onClick,
}: Readonly<CvTextLinkProps>) {
  return (
    <a href={href} download={download} onClick={onClick} className={cx(LINK, focusRing, className)}>
      <Download size={16} aria-hidden />
      <span className={UNDERLINE}>{label}</span>
    </a>
  );
}

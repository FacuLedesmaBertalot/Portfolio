import { CodeXml } from 'lucide-react';
import { skillIcons } from '@/lib/stack/skillIcons';
import { cx } from '@/lib/ui/cx';

interface SkillBadgeProps {
  name: string;
  icon: string;
  learning?: boolean;
}

export function SkillBadge({ name, icon, learning = false }: Readonly<SkillBadgeProps>) {
  const Icon = skillIcons[icon] ?? CodeXml;
  return (
    <li className="flex">
      <span
        className={cx(
          'group relative inline-flex min-w-16 cursor-pointer items-center justify-center gap-2 rounded-sm border border-line-strong px-5 py-2 font-semibold text-ink',
          learning && 'border-dashed',
        )}
      >
        <Icon
          aria-hidden="true"
          className="size-4 shrink-0 transition-[opacity,scale] duration-400 ease-out pointer-fine:absolute pointer-fine:inset-0 pointer-fine:m-auto pointer-fine:size-6 pointer-fine:scale-75 pointer-fine:opacity-0 pointer-fine:group-hover:scale-100 pointer-fine:group-hover:opacity-100"
        />
        <span className="transition-opacity duration-300 pointer-fine:group-hover:opacity-0">
          {name}
        </span>
      </span>
    </li>
  );
}

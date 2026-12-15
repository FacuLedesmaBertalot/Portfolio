import { useTranslation } from 'react-i18next';
import { TypedText } from '@/components/typewriter/TypedText';
import type { CaretMode } from '@/lib/typewriter/typing';

interface TypingView {
  text: string;
  cursor: number;
  caret?: CaretMode;
}

interface HeroTitleProps {
  titleId: string;
  name: TypingView;
  role: TypingView;
}

/**
 * El nombre (`h1`) y el rol, con efecto de máquina de escribir. Para el lector de pantalla son
 * el nombre completo y el rol principal, fijos: el cursor y la rotación son solo visuales.
 */
export function HeroTitle({ titleId, name, role }: Readonly<HeroTitleProps>) {
  const { t } = useTranslation('hero');

  return (
    <div>
      <h1 id={titleId} className="font-display text-display text-ink">
        <TypedText text={t('name')} typed={name.text.slice(0, name.cursor)} caret={name.caret} />
      </h1>
      <p className="mt-4 font-mono text-xl tracking-wide text-link md:text-2xl">
        <span aria-hidden="true" className="mr-3 text-ink-muted">
          {'>'}
        </span>
        <TypedText
          text={t('role.fullstack')}
          typed={role.text.slice(0, role.cursor)}
          tail={role.text.slice(role.cursor)}
          caret={role.caret}
        />
      </p>
    </div>
  );
}

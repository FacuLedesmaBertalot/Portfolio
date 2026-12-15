import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TypedText } from '@/components/typewriter/TypedText';
import { terminalLines, terminalTitle, type TerminalLine } from '@/data/about/terminal';
import { useTypewriter } from '@/hooks/typewriter/useTypewriter';
import { cx } from '@/lib/ui/cx';

const FIRST_DELAY = 700;
const NEXT_DELAY = 350;
const TYPE_SPEED = 55;

interface LineProps {
  line: TerminalLine;
  index: number;
  active: boolean;
  onDone: (index: number) => void;
}

function Line({ line, index, active, onDone }: Readonly<LineProps>) {
  const { t } = useTranslation('about');
  const { typed, done } = useTypewriter(line.command, {
    speed: TYPE_SPEED,
    delay: index === 0 ? FIRST_DELAY : NEXT_DELAY,
    enabled: active,
  });

  useEffect(() => {
    if (active && done) onDone(index);
  }, [active, done, index, onDone]);

  return (
    <div>
      <p className="text-ink">
        <span className="mr-2 text-link">$</span>
        <TypedText
          text={line.command}
          typed={typed}
          caret={active && !done ? 'steady' : undefined}
        />
      </p>
      <p className={cx('mt-1 pl-4 text-ink-muted', !done && 'invisible')}>
        {line.marker && <span className="mr-2 text-accent">●</span>}
        {t(`terminal.${line.id}`)}
      </p>
    </div>
  );
}

export function TerminalWindow({ ready }: Readonly<{ ready: boolean }>) {
  const [finished, setFinished] = useState(0);
  const handleDone = useCallback((index: number) => {
    setFinished((current) => Math.max(current, index + 1));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-lg border border-line bg-surface font-mono text-sm shadow-raised"
    >
      <div className="flex items-center gap-2 border-b border-line bg-sunken px-4 py-3">
        <span className="size-2.5 rounded-full bg-accent" />
        <span className="size-2.5 rounded-full bg-primary" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="ml-2 text-xs text-ink-muted">{terminalTitle}</span>
      </div>
      <div className="space-y-4 p-5">
        {terminalLines.map((line, index) => (
          <Line
            key={line.id}
            line={line}
            index={index}
            active={ready && finished >= index}
            onDone={handleDone}
          />
        ))}
      </div>
    </div>
  );
}

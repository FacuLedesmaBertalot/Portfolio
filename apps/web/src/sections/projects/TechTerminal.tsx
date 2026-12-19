import { useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { TerminalFrame } from '@/components/typewriter/TerminalFrame';
import { skills } from '@/data/stack/skills';
import { searchTechnology, type SearchReply } from '@/lib/projects/searchTechnology';
import { TerminalPrompt } from '@/sections/projects/TerminalPrompt';
import { TerminalReply } from '@/sections/projects/TerminalReply';

interface TechTerminalProps {
  tabs: ReactNode;
  technologies: readonly string[];
  technology: string;
  count: number;
  onFilter: (technology: string) => void;
}

export function TechTerminal({
  tabs,
  technologies,
  technology,
  count,
  onFilter,
}: Readonly<TechTerminalProps>) {
  const { t } = useTranslation('projects');
  const frameRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState('');
  const [reply, setReply] = useState<SearchReply>({ kind: 'hint' });

  const run = (command: string) => {
    const next = searchTechnology(command, { technologies, skills });
    setReply(next);
    if (next.kind === 'found') onFilter(next.technology);
    if (next.kind === 'hint') onFilter('');
  };
  const remove = () => {
    frameRef.current?.querySelector<HTMLButtonElement>('[aria-pressed=true]')?.focus();
    setInput('');
    run('');
  };

  return (
    <TerminalFrame ref={frameRef} title={t('terminal.title')} tabs={tabs}>
      <div className="space-y-2 px-4 py-3 lg:grid lg:grid-cols-2 lg:items-start lg:gap-6 lg:space-y-0">
        <TerminalPrompt
          value={input}
          technologies={technologies}
          technology={technology}
          onChange={setInput}
          onSubmit={() => {
            run(input);
          }}
          onRemove={remove}
        />
        <div className="lg:pt-2 lg:has-[ul]:col-span-2">
          <TerminalReply
            reply={reply}
            count={count}
            technologies={technologies}
            onPick={(picked) => {
              setInput(picked);
              run(picked);
            }}
          />
        </div>
      </div>
    </TerminalFrame>
  );
}

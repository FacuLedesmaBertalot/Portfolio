import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import type { SearchReply } from '@/lib/projects/searchTechnology';

interface TerminalReplyProps {
  reply: SearchReply;
  count: number;
  technologies: readonly string[];
  onPick: (technology: string) => void;
}

function useReplyText(reply: SearchReply, count: number): string {
  const { t } = useTranslation('projects');

  switch (reply.kind) {
    case 'hint':
      return t('terminal.hint');
    case 'list':
      return t('terminal.list');
    case 'found':
      return t('terminal.found', { count, technology: reply.technology });
    case 'skill':
      return reply.learning
        ? t('terminal.learning', { technology: reply.name })
        : t('terminal.inStack', { technology: reply.name });
    case 'suggest':
      return t('terminal.suggest');
    case 'unknown':
      return t('terminal.unknown', { technology: reply.query });
  }
}

function replyOptions(reply: SearchReply, technologies: readonly string[]): readonly string[] {
  if (reply.kind === 'list') return technologies;
  return reply.kind === 'suggest' ? reply.options : [];
}

export function TerminalReply({
  reply,
  count,
  technologies,
  onPick,
}: Readonly<TerminalReplyProps>) {
  const text = useReplyText(reply, count);
  const options = replyOptions(reply, technologies);

  return (
    <div className="space-y-2">
      <p aria-live="polite" className="text-ink-muted">
        {reply.kind === 'found' && (
          <span aria-hidden="true" className="mr-2 text-accent">
            ●
          </span>
        )}
        {text}
      </p>
      {options.length > 0 && (
        <ul className="flex flex-wrap gap-1">
          {options.map((technology) => (
            <li key={technology}>
              <Button
                variant="ghost"
                size="sm"
                className="text-link"
                onClick={() => {
                  onPick(technology);
                }}
              >
                {technology}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

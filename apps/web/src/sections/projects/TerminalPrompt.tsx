import { CornerDownLeft, X } from 'lucide-react';
import { useId, type SyntheticEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';

interface TerminalPromptProps {
  value: string;
  technologies: readonly string[];
  technology: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onRemove: () => void;
}

export function TerminalPrompt({
  value,
  technologies,
  technology,
  onChange,
  onSubmit,
  onRemove,
}: Readonly<TerminalPromptProps>) {
  const { t } = useTranslation('projects');
  const inputId = useId();
  const listId = useId();

  const submit = (event: SyntheticEvent) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={submit} className="flex items-center gap-2">
      <label htmlFor={inputId} className="sr-only">
        {t('terminal.label')}
      </label>
      <span aria-hidden="true" className="text-link">
        $
      </span>
      <input
        id={inputId}
        list={listId}
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
        }}
        placeholder={t('terminal.placeholder')}
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="search"
        className="min-h-9 pointer-coarse:min-h-11 min-w-0 flex-1 rounded-sm bg-transparent px-1 text-base text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-focus sm:text-sm [&::-webkit-calendar-picker-indicator]:hidden!"
      />
      <datalist id={listId}>
        {technologies.map((option) => (
          <option key={option} value={option} />
        ))}
      </datalist>
      {technology && (
        <Button
          size="sm"
          aria-label={t('filters.removeTechnology', { technology })}
          onClick={onRemove}
        >
          {technology}
          <X size={14} aria-hidden />
        </Button>
      )}
      <Button
        type="submit"
        variant="ghost"
        size="sm"
        className="pointer-coarse:min-w-11"
        aria-label={t('terminal.run')}
      >
        <CornerDownLeft size={16} aria-hidden />
      </Button>
    </form>
  );
}

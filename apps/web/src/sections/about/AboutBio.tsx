import { useTranslation } from 'react-i18next';

const PARAGRAPHS = ['bio.origin', 'bio.today', 'bio.goal'] as const;

export function AboutBio() {
  const { t } = useTranslation('about');

  return (
    <div className="max-w-[65ch] space-y-4 text-lg text-ink-muted">
      {PARAGRAPHS.map((key) => (
        <p key={key}>{t(key)}</p>
      ))}
    </div>
  );
}

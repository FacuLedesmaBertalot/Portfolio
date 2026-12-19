import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Container } from '@/components/ui/Container';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <main id="main" className="flex-1 py-10 md:py-16">
      <Container className="space-y-4">
        <h1 className="text-3xl font-semibold text-ink">{t('notFound.title')}</h1>
        <Link
          to="/"
          className={cx(
            'inline-flex min-h-11 items-center rounded-md text-link underline underline-offset-4',
            focusRing,
          )}
        >
          {t('notFound.home')}
        </Link>
      </Container>
    </main>
  );
}

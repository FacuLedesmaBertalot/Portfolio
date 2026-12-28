import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import i18n from '@/lib/i18n';
import type { Language } from '@/locales';
import { TestProviders } from '@/test/TestProviders';

export async function renderWithProviders(ui: ReactElement, language: Language = 'es') {
  await i18n.changeLanguage(language);
  return render(ui, { wrapper: TestProviders });
}

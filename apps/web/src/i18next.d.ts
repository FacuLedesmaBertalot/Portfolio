import type { defaultNS, resources } from '@/locales';

// Tipa `t('clave')`: una clave inexistente en `es` es un error de compilación.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: typeof defaultNS;
    resources: (typeof resources)['es'];
  }
}

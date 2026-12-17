import type { Localized } from '@portfolio/shared';

export interface YearMonth {
  year: number;
  month?: number;
}

export interface BackgroundEntry {
  id: string;
  title: Localized<string>;
  organization: string;
  start: YearMonth;
  end: YearMonth | 'present';
  description?: Localized<string>;
  tasks?: Localized<readonly string[]>;
}

export const experience: readonly BackgroundEntry[] = [
  {
    id: 'talently-lab',
    title: { es: 'Desarrollador Frontend', en: 'Frontend Developer' },
    organization: 'Talently Lab',
    start: { year: 2026, month: 9 },
    end: 'present',
    description: {
      es: 'Desarrollo del frontend de una plataforma e-commerce MVP construida en un entorno colaborativo ágil y multirol.',
      en: 'Frontend development of an e-commerce MVP built in an agile, collaborative, cross-functional team.',
    },
    tasks: {
      es: [
        'Implementación de la arquitectura base y el sistema de autenticación integral con Context API, Axios (interceptores para tokens y manejo de sesiones) y rutas protegidas por roles (cliente/admin) consumiendo una API REST real.',
        'Coordinación técnica interdisciplinaria para validar contratos de API, alinear wireframes de UX/UI con requerimientos técnicos y desbloquear revisiones de código cross-team (QA y Mobile).',
      ],
      en: [
        'Built the base architecture and the full authentication system with Context API, Axios (interceptors for tokens and session handling) and role-based protected routes (customer/admin) against a real REST API.',
        'Coordinated across disciplines to validate API contracts, align UX/UI wireframes with technical requirements and unblock cross-team code reviews (QA and Mobile).',
      ],
    },
  },
];

export const education: readonly BackgroundEntry[] = [
  {
    id: 'unco-web',
    title: {
      es: 'Tecnicatura Universitaria en Desarrollo Web',
      en: 'University Technical Degree in Web Development',
    },
    organization: 'Universidad Nacional del Comahue (UNCo)',
    start: { year: 2023 },
    end: { year: 2026 },
  },
];

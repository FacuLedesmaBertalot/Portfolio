import type { ProjectDetail } from '@/types/projects';

export const smgDetail: ProjectDetail = {
  overview: {
    es: 'Trabajo final de la carrera de Desarrollo Web, hecho en equipo para una empresa de alquiler de maquinaria pesada. Es un sistema interno para controlar los equipos, sus alquileres y su mantenimiento. Yo me ocupé del backend.',
    en: 'Final project of the Web Development degree, built as a team for a heavy machinery rental company. It is an internal system to keep track of the equipment, its rentals and its maintenance. I took care of the backend.',
  },
  implementation: {
    es: 'Es una API REST con NestJS y TypeScript, organizada en un módulo por dominio: equipos, alquileres, clientes, vendedores, checklists, avisos de mantenimiento, notificaciones, vacantes y postulaciones. Los datos están en PostgreSQL, modelados con Prisma y versionados con migraciones. Cada equipo tiene un código QR que abre su checklist de inspección. El acceso usa JWT y permisos por rol y por módulo (RBAC dinámico), y los DTO validan cada entrada. La API suma un análisis de CV con IA, que pide consentimiento y marca cuando el resumen quedó desactualizado. Los flujos de negocio se probaron con Postman.',
    en: 'It is a REST API built with NestJS and TypeScript, organized in one module per domain: equipment, rentals, clients, sales reps, checklists, maintenance alerts, notifications, job openings and applications. Data lives in PostgreSQL, modeled with Prisma and versioned with migrations. Every machine has a QR code that opens its inspection checklist. Access uses JWT and permissions per role and per module (dynamic RBAC), and DTOs validate every input. The API adds an AI résumé analysis that asks for consent and flags when the summary is out of date. The business flows were tested with Postman.',
  },
  deployment: {
    es: 'La API está en Vercel, con un entorno de staging para que el frontend pruebe la integración. El equipo trabaja con Git Flow: develop para integrar, staging para probar y main para las entregas.',
    en: 'The API runs on Vercel, with a staging environment for the frontend to test the integration. The team follows Git Flow: develop to integrate, staging to test and main for deliveries.',
  },
};

# apps/api

API del portfolio: Node.js + Express 5 + TypeScript (ESM).

## Puesta en marcha

1. Copiá `apps/api/.env.example` a `apps/api/.env` y ajustá los valores.
2. Desde la raíz del monorepo: `npm run dev -w apps/api`.

## Scripts

Desde la raíz del monorepo (`npm run dev` levanta web y api juntas; `npm run lint`, `typecheck` y `build` corren en todos los workspaces):

- `npm run dev -w apps/api`: servidor con recarga (`tsx watch`); carga `.env` si existe.
- `npm run build -w apps/api`: compila a `apps/api/dist` con `tsc`.
- `npm run start -w apps/api`: corre el build (`node dist/index.js`).
- `npm run lint -w apps/api`: ESLint (configuración compartida en `eslint.config.mjs`, en la raíz).
- `npm run typecheck -w apps/api`: solo TypeScript.

## Estructura

- `src/index.ts`: lee el entorno y hace `listen`. Es lo único que toca `process.env`.
- `src/app.ts`: `createApp(config)` arma la app de Express sin escuchar, para testearla con Supertest.
- `src/config/env.ts`: esquema Zod de las variables de entorno. Si falta o es inválida alguna, la API no arranca.
- `src/routes/`: un router por recurso (`health.routes.ts`).

## Variables de entorno

| Variable      | Obligatoria | Descripción                                                   |
| ------------- | ----------- | ------------------------------------------------------------- |
| `NODE_ENV`    | No          | `development` (por defecto), `production` o `test`.           |
| `PORT`        | No          | Puerto de escucha. Por defecto `3000`.                        |
| `CORS_ORIGIN` | Sí          | Origen del front permitido por CORS, sin ruta ni barra final. |

Cada variable nueva se agrega al esquema, a `.env.example` y a esta tabla.

## Convenciones

- Los imports relativos llevan extensión `.js` (ESM con `moduleResolution: nodenext`).
- Plan y reglas del proyecto: `docs/PLAN.md`.

## Endpoints

- `GET /api/health`: responde `{ "status": "ok" }`.

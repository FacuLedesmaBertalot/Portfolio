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
- `npm run test -w apps/api`: Vitest + Supertest, una sola corrida (`test:watch` queda escuchando cambios). Los tests viven junto al código (`*.test.ts`) y `src/test/` tiene la app de prueba con el envío de correo falso.

## Estructura

- `src/index.ts`: lee el entorno, hace `listen` y exporta la app (es la entrada que usa Vercel). Es lo único que toca `process.env`.
- `src/create-app.ts`: `createApp(env, sendMail, createStore)` arma la app de Express sin escuchar, para testearla con Supertest.
- `src/config/env.ts`: esquema Zod de las variables de entorno. Si falta o es inválida alguna, la API no arranca.
- `src/routes/`: un router por recurso (`health.routes.ts`, `contact.routes.ts`).
- `src/controllers/`: lo que responde cada ruta.
- `src/middlewares/`: límite de envíos, solo JSON, honeypot, validación y errores.
- `src/services/`: envío de correo y contadores del límite de envíos (Redis o memoria). `createApp` recibe las dos cosas, así los tests usan falsas.
- `src/templates/`: el correo que llega por cada mensaje.

## Variables de entorno

| Variable            | Obligatoria   | Descripción                                                   |
| ------------------- | ------------- | ------------------------------------------------------------- |
| `NODE_ENV`          | No            | `development` (por defecto), `production` o `test`.           |
| `PORT`              | No            | Puerto de escucha. Por defecto `3000`.                        |
| `CORS_ORIGIN`       | Sí            | Origen del front permitido por CORS, sin ruta ni barra final. |
| `SMTP_HOST`         | No            | Servidor SMTP. Por defecto `smtp.gmail.com`.                  |
| `SMTP_PORT`         | No            | Por defecto `465` (TLS). En producción otro puerto exige TLS. |
| `SMTP_USER`         | En producción | Cuenta que envía.                                             |
| `SMTP_PASS`         | En producción | Contraseña de aplicación de Google; los espacios se ignoran.  |
| `CONTACT_TO`        | En producción | Dónde llegan los mensajes.                                    |
| `KV_REST_API_URL`   | En producción | URL REST del Redis de Upstash.                                |
| `KV_REST_API_TOKEN` | En producción | Token de ese Redis.                                           |

`SMTP_USER`, `SMTP_PASS` y `CONTACT_TO` van juntas, igual que las dos de Redis: si falta alguna del grupo, la API no arranca. "En producción" incluye las vistas previas de Vercel.

### Correo con Gmail

1. Usá una cuenta dedicada solo al envío y activá la verificación en dos pasos.
2. Creá una contraseña de aplicación en la seguridad de la cuenta de Google.
3. Completá las tres variables en `apps/api/.env` y reiniciá la API.

Cada variable nueva se agrega al esquema, a `.env.example` y a esta tabla.

## Publicación

Proyecto `devledesmabertalot-api` de Vercel, con Root Directory `apps/api`. Las variables de correo se cargan como secretas y las de Redis las agrega la integración de Upstash. No hay que cargar `NODE_ENV` ni `PORT`: con `NODE_ENV=production`, npm saltea las dependencias de desarrollo y el build falla.

## Convenciones

- Los imports relativos llevan extensión `.js` (ESM con `moduleResolution: nodenext`).
- Plan y reglas del proyecto: `docs/PLAN.md`.

## Endpoints

- `GET /api/health`: responde `{ "status": "ok" }`.
- `POST /api/contact`: recibe JSON (hasta 10 kB) con `name`, `email`, `message` y el honeypot `website`; las reglas están en `contactSchema`, de `packages/shared`. Responde `{ "ok": true }`. Envía el correo por SMTP a `CONTACT_TO`, con el remitente del formulario en `Reply-To`; sin las variables de correo, en desarrollo solo deja un aviso en el log.

Los errores responden `{ "error": "<código>" }` y, si falla la validación, `fields` con una clave de i18n por campo:

| Estado | Código                   | Cuándo                                       |
| ------ | ------------------------ | -------------------------------------------- |
| 400    | `errors.validation`      | Algún campo no cumple el esquema.            |
| 400    | `errors.invalidBody`     | El JSON está mal formado.                    |
| 404    | `errors.notFound`        | La ruta no existe.                           |
| 413    | `errors.payloadTooLarge` | El cuerpo pasa los 10 kB.                    |
| 415    | `errors.contentType`     | El cuerpo no es `application/json`.          |
| 429    | `errors.rateLimit`       | Más de 5 pedidos en 15 minutos desde una IP. |
| 429    | `errors.dailyLimit`      | Ya se hicieron 50 envíos en el día.          |
| 500    | `errors.server`          | Falló el envío u otro error interno.         |

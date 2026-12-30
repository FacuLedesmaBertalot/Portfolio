# Portfolio

Portfolio personal bilingüe (español / inglés) de Facundo Ledesma, con las secciones Sobre mí, Stack técnico, Proyectos, Certificados, Descargar CV y Contacto.

**Sitio:** <https://devledesmabertalot.vercel.app>

![Inicio del sitio, con el nombre, el título que se escribe solo y la montaña de fondo](./docs/screenshots/inicio.jpg)

|                                      Proyectos                                       |                  Detalle en inglés y modo oscuro                  |                         Móvil                          |
| :----------------------------------------------------------------------------------: | :---------------------------------------------------------------: | :----------------------------------------------------: |
| ![Carrusel de proyectos con filtro por tecnología](./docs/screenshots/proyectos.jpg) | ![Detalle de un proyecto](./docs/screenshots/proyecto-oscuro.jpg) | ![Inicio en un teléfono](./docs/screenshots/movil.jpg) |

## Qué hace

- Español e inglés con una URL por idioma (`/es` y `/en`), `hreflang` y sitemap.
- Modo claro y oscuro, escenas que se relevan al scrollear y animaciones que respetan `prefers-reduced-motion`.
- Proyectos con filtro por categoría y tecnología, y una página de detalle por cada uno.
- Formulario de contacto que envía un correo, con honeypot y límite de envíos.
- Agregar un proyecto, un certificado o una tecnología es editar un archivo de datos tipado, sin tocar componentes.

## Stack

| Parte    | Tecnología                                                        |
| -------- | ----------------------------------------------------------------- |
| Front    | React, Vite, TypeScript, Tailwind CSS, i18next                    |
| API      | Node.js, Express 5, TypeScript, Zod, Nodemailer                   |
| Calidad  | Vitest, Testing Library, Supertest, ESLint, Prettier, Husky       |
| Deploy   | Vercel (front y API), Upstash Redis, GitHub Actions, CodeQL       |
| Monorepo | npm workspaces, con los esquemas compartidos en `packages/shared` |

## Requisitos

- Node 24 (la versión está en `.nvmrc`; con nvm: `nvm use`).
- npm 10 o superior.

## Cómo correrlo

```bash
# 1. Instalar las dependencias de todo el monorepo
npm install

# 2. Crear el .env de la API
cp apps/api/.env.example apps/api/.env

# 3. Levantar el front y la API juntos
npm run dev
```

- Front: <http://localhost:5173>
- API: <http://localhost:3000/api/health>

## Variables de entorno

En local alcanza con copiar el `.env.example`: sin datos de correo la API no envía nada, y sin Redis el límite de envíos cuenta en memoria. Los `.env` no se commitean.

| Variable                               | Dónde | Para qué                                                          |
| -------------------------------------- | ----- | ----------------------------------------------------------------- |
| `VITE_API_URL`                         | Front | Dirección de la API. En desarrollo, si falta, usa el puerto 3000. |
| `CORS_ORIGIN`                          | API   | Origen del front permitido.                                       |
| `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO` | API   | Envío del formulario. Obligatorias al publicar.                   |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | API   | Redis del límite de envíos. Obligatorias al publicar.             |

El detalle completo está en [`apps/api/README.md`](./apps/api/README.md).

## Comandos

Se corren desde la raíz. Salvo `dev`, `format`, `format:check` e `i18n:check`, se ejecutan en todos los workspaces que tengan ese script.

| Comando                | Qué hace                                                    |
| ---------------------- | ----------------------------------------------------------- |
| `npm run dev`          | Levanta el front y la API juntos                            |
| `npm run build`        | Compila todo                                                |
| `npm run lint`         | ESLint (incluye reglas de tamaño, complejidad y duplicados) |
| `npm run typecheck`    | Chequeo de tipos con TypeScript                             |
| `npm run test`         | Tests de la API y del front con Vitest                      |
| `npm run format`       | Aplica Prettier a todo el repo                              |
| `npm run format:check` | Verifica el formato sin modificar nada                      |
| `npm run i18n:check`   | Falla si falta un texto en español o en inglés              |

Para un solo workspace: `npm run <script> -w apps/web` o `-w apps/api`.

## Estructura

```
apps/
  web/        Front: React + Vite + Tailwind
  api/        API: Express + TypeScript
packages/
  shared/     Esquemas y tipos que usan el front y la API
docs/         Plan, diseño y capturas
scripts/      Chequeo de traducciones y captura de las escenas para el teléfono
```

Cada app tiene su propio README: [`apps/web`](./apps/web/README.md) y [`apps/api`](./apps/api/README.md).

## Publicación

Son dos proyectos de Vercel sobre el mismo repositorio. Cada PR genera una vista previa y cada merge a `main` publica.

| Parte | Root Directory | Producción                                  |
| ----- | -------------- | ------------------------------------------- |
| Front | `apps/web`     | <https://devledesmabertalot.vercel.app>     |
| API   | `apps/api`     | <https://devledesmabertalot-api.vercel.app> |

## Cómo se trabaja

- `main` está protegida: no se commitea directo. Cada tarea del [plan](./docs/PLAN.md) es una issue con su rama (`feature/M3-02-project-card`) y un PR.
- Los commits y los títulos de PR siguen Conventional Commits (`feat(web): ...`, `fix(api): ...`). Un hook de Git lo verifica.
- Al commitear, ESLint y Prettier corren solos sobre los archivos modificados.
- El CI de cada PR verifica formato, lint, traducciones, tipos, tests y build.

## Licencias

- **Código:** [MIT](./LICENSE).
- **Contenido personal** (textos, CV, fotos, certificados y datos): todos los derechos reservados. Ver [`CONTENT-LICENSE.md`](./CONTENT-LICENSE.md).

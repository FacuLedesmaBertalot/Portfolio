# Portfolio

Portfolio personal bilingüe (español / inglés) de Facundo Ledesma, con las secciones Sobre mí, Stack técnico, Proyectos, Certificados, Descargar CV y Contacto.

Agregar un proyecto, un certificado o una tecnología es editar un archivo de datos tipado, sin tocar componentes.

> El proyecto está en construcción. El avance y lo que sigue están en [`docs/PLAN.md`](./docs/PLAN.md).

## Stack

| Parte    | Tecnología                                       |
| -------- | ------------------------------------------------ |
| Front    | React, Vite, TypeScript, Tailwind CSS, i18next   |
| API      | Node.js, Express 5, TypeScript, Zod              |
| Calidad  | ESLint, Prettier, Husky, lint-staged, commitlint |
| Monorepo | npm workspaces                                   |

Los tests usan Vitest, con Testing Library en el front y Supertest en la API. Los esquemas que comparten front y API están en `packages/shared`.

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

El `.env` va dentro de `apps/api/` y no se commitea. Cada variable está explicada en [`apps/api/README.md`](./apps/api/README.md).

## Comandos

Se corren desde la raíz. Salvo `dev`, `format`, `format:check` e `i18n:check`, se ejecutan en todos los workspaces que tengan ese script.

| Comando                | Qué hace                                                    |
| ---------------------- | ----------------------------------------------------------- |
| `npm run dev`          | Levanta el front y la API juntos                            |
| `npm run build`        | Compila el front y la API                                   |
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
  shared/     Esquemas y tipos compartidos (todavía no existe)
docs/         Plan del proyecto (docs/PLAN.md)
scripts/      Configuración del repo en GitHub
```

Cada app tiene su propio README con los detalles: [`apps/web`](./apps/web/README.md) y [`apps/api`](./apps/api/README.md).

## Cómo se trabaja

- `main` está protegida: no se commitea directo. Cada tarea del plan es una issue con su rama (`feature/M3-02-project-card`) y un PR.
- Los commits y los títulos de PR siguen Conventional Commits (`feat(web): ...`, `fix(api): ...`). Un hook de Git lo verifica.
- Al commitear, ESLint y Prettier corren solos sobre los archivos modificados.
- El CI de cada PR verifica formato, lint, tipos y build.
- La configuración del repo en GitHub (ramas, labels, milestones) está en [`GITHUB-SETUP.md`](./GITHUB-SETUP.md).

## Licencias

- **Código:** [MIT](./LICENSE).
- **Contenido personal** (textos, CV, fotos, certificados y datos): todos los derechos reservados. Ver [`CONTENT-LICENSE.md`](./CONTENT-LICENSE.md).

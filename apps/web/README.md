# apps/web

Front-end del portfolio: React + Vite + TypeScript + Tailwind CSS.

## Scripts

Desde la raíz del monorepo (`npm run dev` levanta web y api juntas; `npm run lint`, `typecheck` y `build` corren en todos los workspaces):

- `npm run dev -w apps/web`: servidor de desarrollo.
- `npm run build -w apps/web`: chequeo de tipos y build de producción.
- `npm run lint -w apps/web`: ESLint (la configuración compartida está en `eslint.config.mjs`, en la raíz).
- `npm run typecheck -w apps/web`: solo TypeScript.
- `npm run test -w apps/web`: Vitest + Testing Library.
- `npm run preview -w apps/web`: sirve el build ya compilado.

## Publicación

Proyecto `portfolio` de Vercel, con Root Directory `apps/web`. La única variable es `VITE_API_URL` (ver `.env.example`); las cabeceras y las rutas están en `vercel.json`. Si cambia la dirección de la API, hay que actualizar también la CSP de ese archivo.

## Convenciones

- Imports con el alias `@/` (por ejemplo `import App from '@/App'`).
- Estilos solo con Tailwind y los tokens del tema.
- Plan y reglas del proyecto: `docs/PLAN.md`.

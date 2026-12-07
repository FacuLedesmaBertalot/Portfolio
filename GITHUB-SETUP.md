# Kit de configuración de GitHub

## Qué incluye

| Archivo                            | Para qué                                                           |
| ---------------------------------- | ------------------------------------------------------------------ |
| `.github/workflows/ci.yml`         | Lint, typecheck, test y build en cada PR y push a `main`           |
| `.github/workflows/pr-title.yml`   | Obliga a que el título del PR siga Conventional Commits            |
| `.github/dependabot.yml`           | PRs semanales agrupados de npm y de GitHub Actions                 |
| `.github/rulesets/main.json`       | Reglas de la rama `main` (la aplica el script)                     |
| `.github/pull_request_template.md` | Checklist de definición de terminado                               |
| `.github/ISSUE_TEMPLATE/`          | Formulario "Tarea del plan" (con módulo y sub-issues) y "Bug"      |
| `scripts/setup-github.sh`          | Configura merge, seguridad, permisos, labels, milestones y ruleset |

## Pasos

1. Copiá `.github/` y `scripts/` a la raíz del repo.
2. Asegurate de tener `.nvmrc` (por ejemplo con `24`) y `package-lock.json` en la raíz: el CI los usa.
3. Commit directo a `main` (es el último commit directo que vas a hacer):
   `git add . && git commit -m "ci: configura workflows, dependabot y plantillas" && git push`
4. Esperá a que el CI corra una vez en verde.
5. Ejecutá `bash scripts/setup-github.sh` (necesita `gh auth login`).
6. A partir de acá: rama por issue → PR → squash merge.

## A mano (no se puede por script)

- **Code scanning:** Settings → Code security → CodeQL analysis → _Default setup_.
- **Webhooks:** por ahora ninguno. Vercel, Netlify o Render se conectan con su GitHub App y despliegan solos.

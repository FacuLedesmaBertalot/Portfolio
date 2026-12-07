#!/usr/bin/env bash
# Configura el repo del portfolio en GitHub. Requiere GitHub CLI (gh) logueado: gh auth login
# Uso (desde la raíz del repo, después de subir la carpeta .github a main):
#   bash scripts/setup-github.sh
set -euo pipefail

REPO=$(gh repo view --json nameWithOwner -q .nameWithOwner)
echo "==> Configurando $REPO"

# ---------- 1. Merge: solo squash, borrar ramas al mergear ----------
echo "==> Opciones de merge"
gh api -X PATCH "repos/$REPO" --silent \
  -F allow_squash_merge=true \
  -F allow_merge_commit=false \
  -F allow_rebase_merge=false \
  -F delete_branch_on_merge=true \
  -F allow_auto_merge=true \
  -F allow_update_branch=true \
  -f squash_merge_commit_title=PR_TITLE \
  -f squash_merge_commit_message=PR_BODY

# ---------- 2. Seguridad ----------
echo "==> Dependabot alerts y security updates"
gh api -X PUT "repos/$REPO/vulnerability-alerts" --silent || echo "   (no se pudo activar alerts)"
gh api -X PUT "repos/$REPO/automated-security-fixes" --silent || echo "   (no se pudo activar security updates)"

echo "==> Secret scanning + push protection"
gh api -X PATCH "repos/$REPO" --silent \
  -f 'security_and_analysis[secret_scanning][status]=enabled' \
  -f 'security_and_analysis[secret_scanning_push_protection][status]=enabled' \
  || echo "   (no disponible en este plan/visibilidad: activalo a mano si podés)"

# ---------- 3. Actions: token de solo lectura por defecto ----------
echo "==> Permisos por defecto del GITHUB_TOKEN: solo lectura"
gh api -X PUT "repos/$REPO/actions/permissions/workflow" --silent \
  -f default_workflow_permissions=read \
  -F can_approve_pull_request_reviews=false

# ---------- 4. Labels ----------
echo "==> Labels"
label() { gh label create "$1" --color "$2" --description "$3" --force >/dev/null; echo "   $1"; }
# tipo
label feature      "1D76DB" "Nueva funcionalidad"
label chore        "C5DEF5" "Mantenimiento, config, dependencias"
label bug          "D73A4A" "Algo no funciona"
label docs         "0075CA" "Documentación"
label test         "BFD4F2" "Tests"
label devops       "5319E7" "Docker, CI/CD, deploy"
label dependencies "0366D6" "Actualización de dependencias"
# área
label frontend     "FBCA04" "apps/web"
label backend      "0E8A16" "apps/api"
label infra        "6F42C1" "Infraestructura"
# prioridad
label P1           "B60205" "Prioridad alta"
label P2           "D93F0B" "Prioridad media"
label P3           "FEF2C0" "Prioridad baja"
# tamaño
label S            "EDEDED" "1 a 3 horas"
label M            "D4C5F9" "1 día"
label L            "8B949E" "2 a 3 días"

# ---------- 5. Milestones (módulos del plan) ----------
echo "==> Milestones"
EXISTING=$(gh api "repos/$REPO/milestones?state=all&per_page=100" -q '.[].title')
for m in \
  "M0 · Setup del proyecto" \
  "M1 · Diseño y layout base" \
  "M2 · Sobre mí" \
  "M3 · Proyectos" \
  "M4 · Certificados" \
  "M5 · Descargar CV" \
  "M6 · Contacto" \
  "M7 · Calidad, SEO y accesibilidad" \
  "M8 · Deploy y CI/CD" \
  "M9 · Inglés / Español" \
  "M10 · Stack técnico"; do
  if grep -qxF "$m" <<<"$EXISTING"; then
    echo "   ya existe: $m"
  else
    gh api "repos/$REPO/milestones" -f title="$m" --silent && echo "   $m"
  fi
done

# ---------- 6. Regla de la rama main (ruleset) ----------
echo "==> Ruleset de main"
if gh api "repos/$REPO/rulesets" -q '.[].name' | grep -qxF "Proteger main"; then
  echo "   ya existe 'Proteger main' (editala desde Settings > Rules si querés cambiarla)"
else
  gh api -X POST "repos/$REPO/rulesets" --input .github/rulesets/main.json --silent \
    && echo "   creada" \
    || echo "   no se pudo crear: en repos privados con plan Free los rulesets no se aplican; hacelo público o usá GitHub Pro"
fi

echo "==> Listo. Revisá Settings > Rules > Rulesets y Settings > Code security."

// Configuración compartida de ESLint para todo el monorepo (flat config).
// Cada workspace corre `eslint .` y ESLint sube hasta este archivo.
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import prettier from 'eslint-config-prettier/flat';
import importX from 'eslint-plugin-import-x';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import sonarjs from 'eslint-plugin-sonarjs';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// Reglas que empujan hacia SOLID y DRY. Ninguna regla de lint garantiza un buen diseño:
// marcan los síntomas (archivos y funciones enormes, duplicación, ciclos) y el resto se
// revisa en el PR: props mínimas, lógica fuera del JSX, y extraer una abstracción recién
// a la tercera repetición en vez de anticiparla.
const designRules = {
  // S — Responsabilidad única: unidades chicas y de poca complejidad
  'max-lines': ['error', { max: 200, skipBlankLines: true, skipComments: true }],
  'max-lines-per-function': ['error', { max: 80, skipBlankLines: true, skipComments: true }],
  complexity: ['error', 10],
  'max-depth': ['error', 3],
  'max-params': ['error', 3],
  'sonarjs/cognitive-complexity': ['error', 15],

  // O — Abierto/cerrado: al sumar un caso a una unión, TypeScript obliga a tratarlo
  '@typescript-eslint/switch-exhaustiveness-check': [
    'error',
    { considerDefaultExhaustiveForUnions: true },
  ],

  // L e I — Sustitución e interfaces chicas: tipos explícitos, sin `any` ni atajos inseguros
  '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
  // Se permiten `interface` y `type` por igual: `Localized<T>` y las uniones necesitan `type`.
  '@typescript-eslint/consistent-type-definitions': 'off',

  // D — Inversión de dependencias: sin ciclos ni imports que se apuntan a sí mismos
  'import-x/no-cycle': 'error',
  'import-x/no-self-import': 'error',

  // DRY — No te repitas
  'sonarjs/no-duplicate-string': ['error', { threshold: 3 }],
  'sonarjs/no-identical-functions': 'error',
  'sonarjs/no-duplicated-branches': 'error',
  'sonarjs/no-identical-expressions': 'error',
  'import-x/no-duplicates': 'error',
};

export default defineConfig([
  { ignores: ['**/dist/**', '**/build/**', '**/coverage/**', '**/node_modules/**'] },

  // TypeScript (todos los workspaces): estricto y con información de tipos
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      importX.flatConfigs.recommended,
      importX.flatConfigs.typescript,
      sonarjs.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    settings: {
      // `project` explícito: desde la raíz (lint-staged en el pre-commit) no hay un
      // tsconfig.json propio y el alias `@/` de apps/web no se resolvería.
      'import-x/resolver-next': [
        createTypeScriptImportResolver({
          project: ['apps/*/tsconfig.json', 'packages/*/tsconfig.json'],
          noWarnOnMultipleProjects: true,
        }),
      ],
    },
    rules: {
      ...designRules,
      'no-console': 'warn',
    },
  },

  // apps/web: React, hooks y accesibilidad
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    extends: [
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      jsxA11y.flatConfigs.recommended,
    ],
    languageOptions: { globals: globals.browser },
  },

  // apps/api: Node. En un servidor, info/warn/error son el log; solo se marca console.log
  {
    files: ['apps/api/**/*.ts'],
    languageOptions: { globals: globals.node },
    rules: { 'no-console': ['warn', { allow: ['info', 'warn', 'error'] }] },
  },

  // Express reconoce un manejador de errores por sus cuatro parámetros
  {
    files: ['apps/api/src/middlewares/error-handler.ts'],
    rules: { 'max-params': ['error', 4] },
  },

  // Archivos de configuración: Node, y sin las reglas de tamaño
  {
    files: ['**/*.config.{ts,js,mjs,cjs}'],
    languageOptions: { globals: globals.node },
    rules: { 'max-lines-per-function': 'off' },
  },

  // JavaScript suelto (configs y scripts)
  {
    files: ['**/*.{js,mjs,cjs}'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },

  // Scripts clásicos que el navegador carga tal cual, sin pasar por Vite (apps/web/public)
  {
    files: ['apps/web/public/**/*.js'],
    languageOptions: { globals: globals.browser, sourceType: 'script' },
  },

  // Datos tipados (proyectos, certificados, skills): crecen con el contenido, no con la lógica
  {
    files: ['apps/web/src/data/**/*.ts'],
    rules: { 'max-lines': 'off' },
  },

  // Tests: las pruebas repiten datos y describen casos, así que se relajan los límites de tamaño
  {
    files: ['**/*.{test,spec}.{ts,tsx}'],
    rules: {
      'max-lines-per-function': 'off',
      'max-lines': 'off',
      'sonarjs/no-duplicate-string': 'off',
    },
  },

  {
    files: ['scripts/render-stills.mjs'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },

  // Siempre al final: apaga las reglas de formato que chocan con Prettier
  prettier,
]);

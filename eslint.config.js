// @ts-check
// ESLint (configuración plana) para todo el monorepo.
// Requiere las dependencias de desarrollo del monorepo.

import { defineConfig } from 'eslint/config'
import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import prettier from 'eslint-config-prettier'
import globals from 'globals'

export default defineConfig(
  // Lo que no es código del proyecto
  {
    ignores: [
      '**/dist/**',
      '**/coverage/**',
      'reports/**',
      '.stryker-tmp/**',
      'vaults/**',
      'specs/**',
      '.claude/**',
    ],
  },

  // Base: JavaScript recomendado + TypeScript estricto con información de tipos
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: { allowDefaultProject: ['vitest.config.ts', 'playwright.config.ts'] },
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/explicit-module-boundary-types': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      eqeqeq: ['error', 'always'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      // Un TODO o un esqueleto del trabajo de tests que llega al PR es código sin terminar que los tests pueden no recorrer.
      'no-warning-comments': ['error', { terms: ['todo', 'fixme'], location: 'start' }],
      'no-restricted-syntax': [
        'error',
        ...[
          ':matches(NewExpression, CallExpression)[callee.name="Error"] > Literal[value=/no implementado/i]',
          ':matches(NewExpression, CallExpression)[callee.name="Error"] > TemplateLiteral > TemplateElement[value.raw=/no implementado/i]',
        ].map((selector) => ({
          selector,
          message: 'Esqueleto sin implementar: el desarrollo lo completa antes del PR.',
        })),
      ],
    },
  },

  // Frontend: navegador, hooks de React y Fast Refresh de Vite
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },

  // API: Node.js
  {
    files: ['apps/api/**/*.ts'],
    languageOptions: { globals: globals.node },
  },

  // Motor de cálculo: funciones puras, sin red, navegador ni sistema de archivos
  {
    files: ['packages/engine/**/*.ts'],
    rules: {
      'no-restricted-globals': [
        'error',
        { name: 'fetch', message: 'El motor es puro: los datos entran por parámetro.' },
        { name: 'window', message: 'El motor no depende del navegador.' },
        { name: 'document', message: 'El motor no depende del navegador.' },
      ],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['node:*', 'fs', 'fs/*', 'http', 'https', 'path'],
              message: 'El motor no usa Node ni red.',
            },
          ],
        },
      ],
    },
  },

  // Tests: algo más de libertad
  {
    files: ['**/*.test.{ts,tsx}', '**/*.spec.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      // Un test salteado o enfocado da verde sin probar nada; .only además apaga el resto de la suite.
      'no-restricted-properties': [
        'error',
        ...['it', 'test', 'describe'].flatMap((object) =>
          ['skip', 'only', 'todo'].map((property) => ({
            object,
            property,
            message: 'Un test que no corre no prueba nada: arreglalo o borralo.',
          })),
        ),
      ],
    },
  },

  // Archivos de configuración en JavaScript: sin reglas que necesitan tipos
  {
    files: ['**/*.{js,mjs,cjs}'],
    extends: [tseslint.configs.disableTypeChecked],
  },

  // Al final: desactiva las reglas de formato (las maneja Prettier)
  prettier,
)

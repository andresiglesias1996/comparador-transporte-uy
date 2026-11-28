---
titulo: "ADR 0010: TypeScript estricto, ESLint con tipos y Prettier"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[0009-stack-react-fastify-vercel-neon]]"
  - "[[0008-mandatory-pr-checks]]"
  - "[[conventions]]"
---

# ADR 0010: TypeScript estricto, ESLint con tipos y Prettier

**Estado:** aceptada · **Fecha:** 2026-11-25

## Contexto

Todo el código es TypeScript (web, API, motor y datos, ver [[0009-stack-react-fastify-vercel-neon]]) y buena parte lo escriben agentes.
Los errores típicos de código generado son promesas sin esperar, `any` que se cuelan, condiciones que siempre dan lo mismo
y lógica de navegador o red metida donde no va. Hace falta un linter que los detecte en cada PR.

## Decisión

| Pieza | Elegido | Archivo |
| --- | --- | --- |
| Compilador | TypeScript en modo estricto, con `noUncheckedIndexedAccess` y `exactOptionalPropertyTypes` | `tsconfig.base.json` |
| Linter | ESLint (configuración plana) + typescript-eslint `strictTypeChecked` y `stylisticTypeChecked` | `eslint.config.js` |
| React | `eslint-plugin-react-hooks` y `eslint-plugin-react-refresh` (Vite) | `eslint.config.js` |
| Formato | Prettier; ESLint no opina de formato (`eslint-config-prettier`) | `.prettierrc.json` |
| Editor | `.editorconfig` para fin de línea, sangría y codificación | `.editorconfig` |

Reglas propias del proyecto:

- **El motor de cálculo es puro:** en `packages/engine` el linter prohíbe `fetch`, `window`, `document` e imports de Node (`fs`, `http`, `node:*`).
- `no-floating-promises` y `no-misused-promises` en error: una promesa sin esperar es un error, no una advertencia.
- `eqeqeq` siempre; `no-console` en advertencia salvo `warn` y `error`.
- Las firmas exportadas llevan tipos explícitos de retorno.

Scripts que tiene que tener el `package.json` raíz (los crea la SPEC del esqueleto del monorepo):

| Script | Comando |
| --- | --- |
| `lint` | `eslint .` |
| `format:check` | `prettier --check .` |
| `format` | `prettier --write .` |
| `typecheck` | `tsc -b` |

Dependencias de desarrollo: `typescript`, `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`,
`eslint-config-prettier`, `globals`, `prettier`. Versiones a fijar en esa SPEC.
En la web se suman Tailwind v4, shadcn/ui y Recharts ([[0011-shadcn-tailwind-components]]).

## CI

Job **`Lint`** en `.github/workflows/ci.yml`: ESLint, Prettier en modo verificación y chequeo de tipos. Es un check obligatorio de [[0008-mandatory-pr-checks]].
Los tests van en un job aparte, **`Tests`**, para que un error de formato no se confunda con un test roto.

## Alternativa descartada

**Biome** (lint y formato en un solo binario, mucho más rápido): más simple de configurar, pero con menos reglas basadas en tipos,
que son las que más errores de código generado atrapan. Se puede reconsiderar si el lint se vuelve lento.

## Consecuencias

- Los archivos de configuración ya están en el repo; empiezan a funcionar cuando exista el `package.json`.
- Las versiones de las dependencias y la configuración exacta de los plugins se verifican al instalarlas, en la SPEC del esqueleto.
- Las notas de las vaults, las SPEC y los informes no se formatean ni se analizan (están en los ignores).

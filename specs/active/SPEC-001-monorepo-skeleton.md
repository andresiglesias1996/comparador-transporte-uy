---
id: SPEC-001
titulo: Esqueleto del monorepo
issue: "#19"
estado: en-desarrollo
creada: 2026-11-29
aprobada_por: Andrés
aprobada_el: 2026-11-29
pr: ""
---

# SPEC-001: Esqueleto del monorepo

> **SPEC viva solo mientras dura su PR** (ADR 0015): se escribe por versiones, se aprueba y se ajusta en el PR si hace falta
> (registrándolo en "Cambios durante el desarrollo"). Al mergear, la documentación la cierra y la archiva: desde ahí es registro histórico
> y no se edita. Lo que el sistema hace hoy está en las vaults.

## Contexto

El repo tiene la base de conocimiento, las skills, los workflows y la configuración de lint, formato y tipos (`eslint.config.js`,
`.prettierrc.json`, `tsconfig.base.json`, `testing.config.json`), pero ningún código: no hay `package.json`. Los jobs `Lint` y `Tests` del CI
pasan sin hacer nada mientras falte (`.github/workflows/ci.yml`).

Sin el esqueleto no se puede construir nada del MVP nivel 1 (#17): el esquema de datos (#20), el sistema de diseño (#21) y las pantallas
(#22, #23, #24) se apoyan en él, y también el scraping (#16). Es el ítem 1 de `vaults/technical/initial-backlog.md`.

Notas: `vaults/technical/architecture.md`, `vaults/technical/decisions/0009-stack-react-fastify-vercel-neon.md`,
`vaults/technical/decisions/0010-typescript-eslint-prettier.md`, `vaults/technical/decisions/0008-mandatory-pr-checks.md`,
`vaults/technical/decisions/0017-mvp-without-api.md` (propuesta) y la investigación `2026-11-29-vercel-monorepo-synthesis`
(T9 y T11, con la prueba de despliegue).

Decisiones de la persona (2026-11-29):
- investigar T9 y T11 antes de cerrar el diseño;
- plan **Hobby** de Vercel, y pasar a Pro antes de monetizar;
- incluir un **E2E mínimo con Playwright**;
- **el MVP nivel 1 no tiene API** (ADR 0017): los datos van dentro de la web;
- **un solo proyecto de Vercel**, `comparador-transporte-uy`, conectado al repo, que despliega **solo `main`** (sin previews).

## Requisitos

1. El repo debe ser un monorepo con npm workspaces: `apps/web`, `packages/engine` y `packages/data`. No se crea `apps/api` (ADR 0017).
2. `apps/web` debe ser una app React 19 + Vite + TypeScript que muestra una página de inicio provisional con el nombre de la web.
3. `packages/engine` y `packages/data` deben existir como paquetes del workspace, importables desde la web, con un export mínimo
   (sin reglas de cálculo ni datos).
4. Desde la raíz deben funcionar `npm run lint`, `format:check`, `format`, `typecheck` y `test` (ADR 0010), con la configuración que ya está
   en el repo y sin desactivar reglas.
5. Los tests corren con Vitest y generan el informe JUnit y la cobertura que esperan `testing.config.json` y `run-tests.ps1`.
6. Un test E2E con Playwright abre la página de inicio contra el build de la web, y `testing.config.json` deja de estar en estado "propuesta".
7. El proyecto de Vercel `comparador-transporte-uy` (raíz `apps/web`, Vite, Node 22, ya configurado) publica producción desde `main`.
8. Dependabot revisa también las dependencias de npm.
9. `validate-tests` toma en cuenta los tests E2E: lee también el informe JUnit de Playwright.

## Fuera de alcance

- `apps/api` y cualquier endpoint: llegan con la primera SPEC que necesite servidor (ruteo), con sus protecciones como requisito (ADR 0017).
- Sistema de diseño, Tailwind, shadcn/ui, la galería de prototipos y los tests `screen` con Testing Library (#21).
- Esquema y contenido de `packages/data` (#20).
- Reglas de cálculo en `packages/engine` y su mutation testing con Stryker (llega con la primera regla).
- Cambiar la protección de los despliegues de Vercel: se decide cuando la web se publique para el público.
- Base de datos (Neon), dominio propio y analítica.
- Los workflows de dogfood, review y document: no se tocan.

## Diseño

### Archivos

| Acción | Ruta | Responsabilidad |
| --- | --- | --- |
| crear | `package.json` | Raíz privada, `"type": "module"`, `workspaces: ["apps/*", "packages/*"]`, `engines.node: ">=22.12"`, scripts y dependencias de desarrollo compartidas |
| crear | `package-lock.json` | Lo genera `npm install`; se commitea (el CI usa `npm ci`) |
| crear | `vitest.config.ts` | Configuración raíz de Vitest con un proyecto por paquete, la web y `tooling` |
| crear | `playwright.config.ts` | E2E: carpeta `e2e/`, solo Chromium, levanta el build de la web en el puerto 4173, informe JUnit en `reports/e2e-junit.xml` |
| crear | `e2e/tsconfig.json` | Tipos de los tests E2E (extiende la base, `noEmit`, tipos de Node) |
| crear | `e2e/home.e2e.ts` | Test E2E de la página de inicio |
| crear | `tooling/tsconfig.json` | Tipos de los tests de configuración del repo (`noEmit`, tipos de Node) |
| crear | `tooling/root-scripts.test.ts` | Test del contrato de scripts de la raíz (ADR 0010) |
| crear | `tooling/lint-engine-purity.test.ts` | Test de la regla de motor puro del ESLint |
| crear | `packages/engine/package.json` | `@ctu/engine`, `"type": "module"`, `exports: { ".": "./src/index.ts" }` |
| crear | `packages/engine/tsconfig.json` | Extiende la base; `module` y `moduleResolution` `Bundler`, `noEmit`, incluye `src` y `test` |
| crear | `packages/engine/src/index.ts` | Export mínimo `ENGINE_VERSION` |
| crear | `packages/engine/test/index.test.ts` | Test del export |
| crear | `packages/data/package.json`, `tsconfig.json`, `src/index.ts`, `test/index.test.ts` | Igual que `engine`, con `@ctu/data` y `DATA_VERSION` |
| crear | `apps/web/package.json` | `@ctu/web`; dependencias `react`, `react-dom`, `@ctu/engine`, `@ctu/data`; scripts `dev`, `build` (`vite build`), `preview` |
| crear | `apps/web/tsconfig.json` | Extiende la base; `module` y `moduleResolution` `Bundler`, `jsx: "react-jsx"`, `lib` con DOM, `noEmit`, incluye `src`, `test` y `vite.config.ts` |
| crear | `apps/web/vite.config.ts` | Plugin de React |
| crear | `apps/web/index.html` | `lang="es-UY"`, `<title>Comparador de transporte</title>`, raíz `#root` |
| crear | `apps/web/src/main.tsx` | Monta `<HomePage />` en `#root` |
| crear | `apps/web/src/HomePage.tsx` | Página provisional (ver Textos clave) |
| crear | `apps/web/test/build.test.ts` | Test del build de producción de la web |
| modificar | `eslint.config.js` | `projectService.allowDefaultProject` para los archivos de configuración de la raíz (`vitest.config.ts`, `playwright.config.ts`); ninguna regla se desactiva |
| modificar | `testing.config.json` | Quita `_estado` y la `_nota` de dogfood; `e2e.comando` pasa a `npx playwright test` (el informe lo fija `playwright.config.ts`); `dogfood.servidor` pasa a `npm run preview --workspace @ctu/web -- --port 4173 --strictPort`; `dogfood.playwright_cli` sigue igual (T15) |
| modificar | `.github/dependabot.yml` | Descomenta el bloque de npm |
| modificar | `.github/workflows/ci.yml` | En "Validar tests contra el plan" pasa también `-E2EJUnit $cfg.e2e.junit` |
| modificar | `.claude/skills/validate-tests/validate.ps1` | Parámetro opcional `-E2EJUnit`: si el archivo existe, sus `testcase` se suman a los del informe de Vitest en la verificación de ejecución |

### Interfaces y tipos

```ts
// packages/engine/src/index.ts
export const ENGINE_VERSION: string // '0.1.0'

// packages/data/src/index.ts
export const DATA_VERSION: string // '0.1.0'

// packages/engine/package.json y packages/data/package.json (mismo formato)
// "exports": { ".": "./src/index.ts" }

// apps/web/src/HomePage.tsx
export function HomePage(): React.JSX.Element
```

Scripts de la raíz:

| Script | Comando |
| --- | --- |
| `lint` | `eslint .` |
| `format` | `prettier --write .` |
| `format:check` | `prettier --check .` |
| `typecheck` | `tsc -b packages/engine packages/data apps/web e2e tooling` |
| `test` | `vitest run` |
| `test:e2e` | `playwright test` |
| `build` | `npm run build --workspace @ctu/web` |

Textos clave de la página provisional:

| Dónde | Texto |
| --- | --- |
| `<title>` y `<h1>` | Comparador de transporte |
| Párrafo | Estamos armando la web que te dice qué medio de transporte te conviene en Uruguay. |
| Pie | `Motor ${ENGINE_VERSION} · Datos ${DATA_VERSION}` (por ejemplo, "Motor 0.1.0 · Datos 0.1.0") |

Proyecto de Vercel (ya configurado el 2026-11-29; no se versiona en el repo):

| Campo | Valor |
| --- | --- |
| Proyecto | `comparador-transporte-uy`, conectado a `andresiglesias1996/comparador-transporte-uy` |
| Rama de producción | `main`; previews desactivados (decisión de la persona, 2026-11-29) |
| Root Directory | `apps/web`, con "Include source files outside of the Root Directory" |
| Framework | Vite (build `npm run build` en `apps/web`, salida `dist`) |
| Node | 22.x |
| Protección | Vercel Authentication en todo salvo dominios propios (como viene por defecto) |

### Flujo de datos

1. **Desarrollo, tests y tipos:** Vite, Vitest y TypeScript resuelven `@ctu/engine` y `@ctu/data` por `exports` y leen el TypeScript fuente.
   No hay paso de build de los paquetes.
2. **Build:** `vite build` en `apps/web` mete el código de los paquetes en el bundle (la prueba de despliegue del 2026-11-29 lo confirmó en Vercel).
3. **Vercel:** con cada push a `main`, el proyecto instala las dependencias en la raíz del workspace y corre el build de `apps/web`.
4. **Página:** `HomePage` muestra los textos fijos y las versiones leídas de los dos paquetes.

### Errores y casos borde

| Situación | Comportamiento esperado |
| --- | --- |
| Un paquete se importa desde Node sin bundler (un script, una futura API) | No está soportado en esta SPEC: los paquetes exportan TypeScript fuente. La primera SPEC con un consumidor en Node los compila (ver ADR 0017) |
| `npm ci` en un clon limpio | Termina sin compilar nada; lint, tipos y tests corren sin build previo |
| `vite preview` sin build previo | El script del E2E siempre construye antes de servir |

### Dependencias

Versiones exactas (registro de npm, 2026-11-29, nota `2026-11-29-vercel-monorepo-synthesis`):

| Paquete | Versión | Dónde | Para qué |
| --- | --- | --- | --- |
| `typescript` | 6.0.3 | raíz (dev) | Compilador. No la 7.0.2: typescript-eslint 8.74.0 pide `typescript <6.1.0` |
| `eslint` | 10.16.0 | raíz (dev) | Linter (ADR 0010) |
| `@eslint/js` | la que pide `eslint` 10.16.0 | raíz (dev) | Reglas recomendadas |
| `typescript-eslint` | 8.74.0 | raíz (dev) | Reglas con tipos |
| `eslint-plugin-react-hooks` | 7.1.1 | raíz (dev) | Reglas de hooks |
| `eslint-plugin-react-refresh` | 0.5.8 | raíz (dev) | Fast Refresh de Vite |
| `eslint-config-prettier` | 10.1.9 | raíz (dev) | Apaga reglas de formato |
| `globals` | 17.14.0 | raíz (dev) | Globales de navegador y Node |
| `prettier` | 3.10.1 | raíz (dev) | Formato |
| `vitest` | 5.1.2 | raíz (dev) | Tests |
| `@vitest/coverage-v8` | 5.1.2 | raíz (dev) | Cobertura (`testing.config.json`) |
| `@playwright/test` | 1.65.1 | raíz (dev) | E2E |
| `@types/node` | ^22 (la última 22.x) | raíz (dev) | Tipos de Node para configuración, `tooling` y `e2e` |
| `react`, `react-dom` | 19.3.1 | `apps/web` | Interfaz |
| `@types/react`, `@types/react-dom` | la última 19.x | `apps/web` (dev) | Tipos de React |
| `vite` | 8.4.0 | `apps/web` (dev) | Build y servidor de desarrollo |
| `@vitejs/plugin-react` | 6.3.0 | `apps/web` (dev) | Plugin de React (pide `vite ^8`) |

Versiones fijas, sin `^`, salvo los `@types/*` marcados. El desarrollador no agrega otras.

### Decisiones de implementación

| Decisión | Elegido | Por qué |
| --- | --- | --- |
| Sin API en el MVP | No se crea `apps/api` | Decisión de la persona y ADR 0017: la API la usaría solo la web y el MVP no la necesita |
| Cómo se consumen los paquetes internos | `exports` al TypeScript fuente, sin build | El único consumidor es Vite (web) y Vitest; la prueba de despliegue confirmó que Vite los empaqueta en Vercel |
| Tests del build y de ESLint en `apps/web/test` y en `tooling/` | Vitest | `validate-tests` lee el JUnit de Vitest; así cada criterio tiene su test con `E-n` |
| E2E en el validador | `validate.ps1` suma el JUnit de Playwright | Sin esto el escenario E2E figura como "no ejecutado" aunque pase |
| Typecheck | `tsc -b` con los proyectos listados, todos `noEmit` | No hay nada que emitir; `tsc -b` acepta varios proyectos como entrada |
| Vitest | Un `vitest.config.ts` raíz con `test.projects` (engine, data, web, tooling) en entorno `node` | Un solo comando desde la raíz, como espera `testing.config.json` |
| Un solo proyecto de Vercel | `comparador-transporte-uy`, producción desde `main` | Decisión de la persona; se borran `transport-web` y `transport-api` |

### Orden de implementación

0. **Base, antes del rojo (cambio 1):** el trabajo de desarrollo crea solo la infraestructura, sin lógica ni textos de producto. Crea el `package.json` raíz con workspaces, scripts y las dependencias de la tabla, el `package-lock.json`, `vitest.config.ts`, `playwright.config.ts`, los `tsconfig.json` de `tooling/`, `e2e/`, los paquetes y la web, los `package.json` de los paquetes y de la web, `apps/web/vite.config.ts` y un `apps/web/index.html` sin título ni textos (solo `#root` y el script de entrada). No crea `src/` de los paquetes ni de la web, ni tests. Commit `chore(repo): base del monorepo para los tests`. Verificable: `npm ci` termina bien y `npx vitest run` arranca (sin tests todavía). Después el trabajo de tests escribe el rojo y sigue el orden de abajo; los archivos que el paso 0 ya creó se completan, no se recrean.
1. Raíz: `package.json` con workspaces, scripts y dependencias de desarrollo; `npm install` genera el `package-lock.json`. Verificable: `npm ci` termina bien.
2. `packages/engine` y `packages/data` con su export, su `tsconfig.json` y sus tests; `vitest.config.ts`. Verificable: `npm test` corre y genera `reports/junit.xml`.
3. `apps/web` (Vite, `HomePage`) y su test de build. Verificable: `npm run build` y `npm run preview --workspace @ctu/web` muestran la página.
4. `playwright.config.ts` y `e2e/home.e2e.ts`. Verificable: `npm run test:e2e` en verde.
5. `tooling/` (contrato de scripts y regla de motor puro) y el cambio en `eslint.config.js`. Verificable: `npm run lint -- --max-warnings=0`, `format:check` y `typecheck` en verde.
6. `testing.config.json`, `dependabot.yml`, `ci.yml` y `validate.ps1`. Verificable: en el PR los jobs `Lint` y `Tests` corren de verdad y `validate.ps1 all -Spec SPEC-001` incluye el E2E.

## Pantallas

No aplica: la única pantalla es una página de inicio provisional (título, un párrafo y las versiones de los paquetes), sin datos ni
interacción, que se reemplaza con la primera pantalla real. `design-screens` exige el sistema de diseño, que llega con #21. Los textos están en Diseño.

## Alternativas evaluadas

| Alternativa | A favor | En contra | Elegida |
| --- | --- | --- | --- |
| Esqueleto con API Fastify en Vercel | Deja lista la API para el ruteo | Expone un endpoint que el MVP no usa; abierta la puede llamar cualquiera, y con Vercel Authentication no la pueden llamar los visitantes | No |
| Esqueleto sin API, datos dentro de la web | Nada expuesto; menos configuración | La API se arma después, con el ruteo | **Sí** |
| Paquetes compilados a `dist/` | Sirven también para Node | Hay que compilar antes de cada test, lint o typecheck, y hoy no hay consumidor en Node | No |
| Paquetes como TypeScript fuente | Sin build; probado con Vite en Vercel | Cuando haya un consumidor en Node hay que compilarlos | **Sí** |

## Criterios de aceptación

- [ ] CA-1: El `package.json` raíz tiene los scripts `lint`, `format`, `format:check`, `typecheck` y `test` con los comandos de Diseño, y en el PR los jobs `Lint` y `Tests` del CI los corren (no el paso "no hay proyecto") y terminan en verde.
- [ ] CA-2: `@ctu/engine` exporta `ENGINE_VERSION` = `'0.1.0'` y `@ctu/data` exporta `DATA_VERSION` = `'0.1.0'`.
- [ ] CA-3: El build de producción de la web genera un `index.html` con `<title>Comparador de transporte</title>` y un bundle que incluye los textos `Motor ` y `Datos ` con la versión `0.1.0`, leída de los paquetes.
- [ ] CA-4: Para un archivo de `packages/engine`, la configuración de ESLint marca como error el uso de `fetch` (regla de motor puro del ADR 0010); para un archivo de `apps/web`, no.
- [ ] CA-5: Con Playwright, la página de inicio servida por `vite preview` en el puerto 4173 muestra el encabezado "Comparador de transporte" y el texto "Motor 0.1.0 · Datos 0.1.0".

## Verificación en Vercel

Vercel solo despliega `main` (los previews están desactivados por decisión de la persona), así que no hay despliegue en el PR.
Cuando el cambio llegue a `main` con un release, la persona revisa con su sesión de Vercel que la producción de
`comparador-transporte-uy` muestre la página de inicio. En el PR, la página se prueba con el E2E (E-8) contra `vite preview`.

## Plan de pruebas

### Análisis de impacto

| Parte | Qué cambia | Tests existentes afectados | Tests nuevos (tipo) |
| --- | --- | --- | --- |
| Motor (`packages/engine`) | Paquete nuevo con un export | Ninguno (no hay tests) | unit |
| Datos (`packages/data`) | Paquete nuevo con un export | Ninguno | unit |
| API (`apps/api`) | No aplica: no hay API (ADR 0017) | Ninguno | Ninguno |
| Pantallas (`apps/web`) | Página provisional | Ninguno | integration (build de Vite), e2e |
| Servicios externos | Vercel (despliegue) | Ninguno | No aplica: se verifica en el PR |
| Configuración del repo | Scripts, ESLint, validador | Ninguno | integration (`tooling/`) |

### Escenarios

| ID | Escenario | Tipo | Datos de entrada | Resultado esperado | Cubre | Oráculo |
| --- | --- | --- | --- | --- | --- | --- |
| E-1 | Scripts de la raíz | integration | `package.json` raíz | `lint` = `eslint .`, `format:check` = `prettier --check .`, `format` = `prettier --write .`, `typecheck` empieza con `tsc -b`, `test` = `vitest run` | CA-1 | ADR 0010 (tabla de scripts) |
| E-2 | Export del motor | unit | `import { ENGINE_VERSION } from '@ctu/engine'` | `'0.1.0'` | CA-2 | Diseño (Interfaces) |
| E-3 | Export de datos | unit | `import { DATA_VERSION } from '@ctu/data'` | `'0.1.0'` | CA-2 | Diseño (Interfaces) |
| E-4 | Regla de motor puro en `engine` | integration | `new ESLint().calculateConfigForFile('packages/engine/src/index.ts')` | `no-restricted-globals` en nivel error (2) e incluye `fetch` | CA-4 | `eslint.config.js` y ADR 0010 |
| E-5 | La regla no aplica a la web | integration | `new ESLint().calculateConfigForFile('apps/web/src/main.tsx')` | `no-restricted-globals` no incluye `fetch` | CA-4 | `eslint.config.js` |
| E-6 | Build de la web: HTML | integration | `build()` de Vite sobre `apps/web` a una carpeta temporal | `index.html` contiene `<title>Comparador de transporte</title>` y `lang="es-UY"` | CA-3 | Textos clave de Diseño |
| E-7 | Build de la web: paquetes en el bundle | integration | El mismo build de E-6 | Algún `.js` de `assets/` contiene `Motor `, `Datos ` y `0.1.0` | CA-3 | Textos clave de Diseño y E-2, E-3 |
| E-8 | Página de inicio en el navegador | e2e | `vite preview` en `http://localhost:4173` | Encabezado de nivel 1 "Comparador de transporte" visible y texto "Motor 0.1.0 · Datos 0.1.0" visible | CA-5 | Textos clave de Diseño |

Los tests llevan el ID en el nombre: `it('E-2 el motor exporta su versión', …)`.
Mutation testing: no aplica en esta SPEC (el motor no tiene reglas; Stryker llega con la primera, ver Fuera de alcance).

## Riesgos

- **Vercel Hobby es solo para uso no comercial:** se arranca ahí por decisión de la persona; antes de monetizar hay que pasar a Pro.
- **Protección de los despliegues:** el proyecto tiene Vercel Authentication en todo salvo dominios propios, así que hoy la web solo la ve
  quien tiene sesión en el equipo de Vercel. Abrirla al público se decide cuando haya algo para publicar.
- **Consumidor futuro en Node:** los paquetes exportan TypeScript fuente; el scraping (#16) o una API los van a tener que compilar o correr con un ejecutor de TypeScript.
- **TypeScript 6.0.3:** cuando typescript-eslint soporte la 7, Dependabot la va a proponer; hay que revisar que pase el lint.

## Notas de la wiki afectadas

Notas que probablemente cambien cuando esto se implemente (las actualiza la Action de documentación al mergear):

- `vaults/technical/architecture.md` (estructura real del repo; la API queda como planificada)
- `vaults/technical/technical-pending.md` (T9 y T11)
- `vaults/technical/testing/strategy.md` (stack de tests confirmado; `validate-tests` lee el JUnit de E2E)
- `vaults/technical/decisions/0009-stack-react-fastify-vercel-neon.md` (la API llega después, ADR 0017)
- `vaults/technical/decisions/0017-mvp-without-api.md` (pasa de propuesta a aceptada)

## Cambios durante el desarrollo

Cuando la SPEC aprobada resulta no viable o aparece una regla de negocio nueva. El desarrollo se detiene hasta que una persona decide;
la SPEC se actualiza y se vuelve a aprobar antes de continuar.

| # | Problema | Alternativas | Decisión | Aprobado por |
| --- | --- | --- | --- | --- |
| 1 | El repo no tiene `package.json` ni configuración de tests: el trabajo de tests no puede escribir ni correr el rojo, y las skills no dicen quién arma esa base (BLOQUEO del 2026-11-29) | A: el trabajo de tests arma la infraestructura antes de los tests. B: una pasada previa de desarrollo arma solo la infraestructura, sin lógica ni textos, y después va el rojo | B. El paso 0 del Orden de implementación lo hace el trabajo de desarrollo; después el trabajo de tests escribe el rojo y el desarrollo implementa el resto. Commit `0970788`. | Andrés (2026-11-29) |

## Evidencia de pruebas

La completa el trabajo de tests (skill `develop`, ADR 0014): un renglón por escenario del plan en cada tabla.
Un cambio no está terminado porque el código funcione: tiene que haber evidencia de que cada escenario se probó.

### Rojo (antes de implementar)

Cada test escrito antes del código y por qué falla. Un test `screen` sobre el prototipo aprobado puede pasar desde el inicio:
se anota `pasa: protege el prototipo`.

| Escenario | Test automatizado | Falla con |
| --- | --- | --- |
| E-1 | `tooling/root-scripts.test.ts` › E-1 | pasa: protege la base (el `package.json` del cambio 1 ya tiene los scripts del contrato) |
| E-2 | `packages/engine/test/index.test.ts` › E-2 | `Error: no implementado` al importar `@ctu/engine` (esqueleto de `ENGINE_VERSION`) |
| E-3 | `packages/data/test/index.test.ts` › E-3 | `Error: no implementado` al importar `@ctu/data` (esqueleto de `DATA_VERSION`) |
| E-4 | `tooling/lint-engine-purity.test.ts` › E-4 | pasa: protege la configuración (`eslint.config.js` ya tiene la regla de motor puro) |
| E-5 | `tooling/lint-engine-purity.test.ts` › E-5 | pasa: protege la configuración (la regla no aplica a `apps/web`) |
| E-6 | `apps/web/test/build.test.ts` › E-6 | Aserción: el `index.html` del build no contiene `<title>Comparador de transporte</title>` |
| E-7 | `apps/web/test/build.test.ts` › E-7 | Aserción: el bundle no incluye `Motor ` (`HomePage` es un esqueleto) |
| E-8 | `e2e/home.e2e.ts` › E-8 | Aserción: no hay encabezado de nivel 1 "Comparador de transporte" |

### Verde (después de implementar)

| Escenario | Test automatizado | Resultado | Ejecución |
| --- | --- | --- | --- |
| E-1 | `tooling/root-scripts.test.ts` › E-1 (3 tests) | pasa | `run-tests.ps1` (2026-11-29) |
| E-2 | `packages/engine/test/index.test.ts` › E-2 | pasa | `run-tests.ps1` (2026-11-29) |
| E-3 | `packages/data/test/index.test.ts` › E-3 | pasa | `run-tests.ps1` (2026-11-29) |
| E-4 | `tooling/lint-engine-purity.test.ts` › E-4 | pasa | `run-tests.ps1` (2026-11-29) |
| E-5 | `tooling/lint-engine-purity.test.ts` › E-5 | pasa | `run-tests.ps1` (2026-11-29) |
| E-6 | `apps/web/test/build.test.ts` › E-6 | pasa | `run-tests.ps1` (2026-11-29) |
| E-7 | `apps/web/test/build.test.ts` › E-7 y `apps/web/test/home-page.test.ts` › E-7 | pasa | `run-tests.ps1` (2026-11-29) |
| E-8 | `e2e/home.e2e.ts` › E-8 | pasa | `npx playwright test` (2026-11-29) |

Resultado: `pasa` o `no aplica: <motivo>` (el motivo lo aprueba la persona al revisar el PR). Ejecución: comando local o enlace al CI.

Cobertura: líneas 100% · ramas 100% (umbrales 80% y 75%; `coverage-report.ps1`, solo Vitest)
Mutation score: no aplica: el motor no tiene reglas de cálculo y Stryker llega con la primera regla (ver Fuera de alcance); umbral 70% sin medir

Mutantes vivos y su justificación (o "Ninguno"): No aplica (sin mutation testing). Para E-1, E-4 y E-5, que pasaron desde el inicio, se probó a mano que detectan una regresión: sacar `fetch` de la regla del motor hace fallar E-4, y prohibir `fetch` en `apps/web` hace fallar E-5; E-1 compara los scripts y los proyectos del typecheck con el contrato.

## Desviaciones

Completa el desarrollo: diferencias menores de implementación que no cambian requisitos, diseño, criterios ni reglas
(esas van en "Cambios durante el desarrollo"). "Ninguna" si no hubo.

- `node_modules/` se agregó al `.gitignore` en la base (paso 0).
- `@eslint/js` quedó fijado en 10.0.1: eslint 10.16.0 no declara qué versión de `@eslint/js` pide.
- `playwright.config.ts` usa `reuseExistingServer: false` en lugar de leer `CI`, para que el E2E siempre sirva el build recién hecho.
- `apps/web/src/main.tsx` lo creó el trabajo de tests para que el build corra; el desarrollo lo dejó como estaba.
- `.gitignore`: se agregaron `**/dist/`, `test-results/`, `playwright-report/` y `*.tsbuildinfo` (salidas de build y de Playwright que no estaban ignoradas).
- `npm run format:check` (CA-1) fallaba en 8 archivos que ya estaban en el repo (`eslint.config.js` y los `.github/*.yml`): se formatearon con `prettier --write`, solo formato, sin cambiar contenido.
- `eslint.config.js`: el cambio de `allowDefaultProject` de la tabla de Archivos ya venía hecho desde la base, así que solo se formateó.
- `ENGINE_VERSION` y `DATA_VERSION` van sin la anotación `: string` porque la regla `no-inferrable-types` del linter la rechaza; el tipo inferido es el mismo.

## Cierre

Completa la documentación (skill `document-changes`): diferencias con la SPEC y contradicciones encontradas.

### Trazabilidad

| Elemento | Referencia |
| --- | --- |
| Issue | #19 |
| SPEC | SPEC-001 |
| PR de implementación | |
| PR de documentación | |
| Tests | |
| Validación de tests | specs/validations/SPEC-001.md |
| ADR | 0017 (propuesta) |
| Páginas de la wiki modificadas | |

Lo que no corresponde se marca "No aplica" (no se deja vacío).

---
id: SPEC-001
titulo: Esqueleto del monorepo
issue: "#19"
estado: borrador          # borrador → en-revision → aprobada → en-desarrollo → implementada → archivada
creada: 2026-11-29
aprobada_por: ""          # solo una persona; un agente nunca completa este campo
aprobada_el: ""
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
`vaults/technical/technical-pending.md` (T9 y T11, en investigación: `2026-11-29-vercel-monorepo`).

Decisiones de la persona (2026-11-29): investigar T9 y T11 antes de cerrar el diseño; arrancar en el plan **Hobby** de Vercel y pasar a Pro
antes de monetizar; incluir un **E2E mínimo con Playwright**.

## Requisitos

1. El repo debe ser un monorepo con npm workspaces: `apps/web`, `apps/api`, `packages/engine` y `packages/data`.
2. `apps/web` debe ser una app React 19 + Vite + TypeScript que muestra una página de inicio provisional con el nombre de la web.
3. `apps/api` debe ser una API Fastify + TypeScript que corre como Vercel Function y responde `GET /salud`.
4. `packages/engine` y `packages/data` deben existir como paquetes del workspace, importables desde la web y la API, con un export mínimo
   (sin reglas de cálculo ni datos).
5. Desde la raíz deben funcionar `npm run lint`, `format:check`, `format`, `typecheck` y `test` (ADR 0010), con la configuración que ya está
   en el repo y sin desactivar reglas.
6. Los tests corren con Vitest y generan el informe JUnit y la cobertura que esperan `testing.config.json` y `run-tests.ps1`.
7. Un test E2E con Playwright abre la página de inicio contra el build de la web, y `testing.config.json` deja de estar en estado "propuesta".
8. La API acepta pedidos del navegador solo desde el dominio de la web, de sus previews y de `localhost` en desarrollo (CORS).
9. Los dos proyectos de Vercel (`transport-web` con raíz `apps/web` y `transport-api` con raíz `apps/api`, ya creados) despliegan
   producción desde `main` y un preview por PR, con la configuración versionada en el repo cuando se pueda (`vercel.json`).
10. Dependabot revisa también las dependencias de npm.
11. `validate-tests` toma en cuenta los tests E2E: lee también el informe JUnit de Playwright.

## Fuera de alcance

- Sistema de diseño, Tailwind, shadcn/ui, la galería de prototipos y los tests `screen` con Testing Library (#21).
- Esquema y contenido de `packages/data` (#20).
- Reglas de cálculo en `packages/engine` y su mutation testing con Stryker (llega con la primera regla).
- Rutas de la API que no sean `/salud` (ruteo, datos) y que la web llame a la API.
- Base de datos (Neon), dominio propio y analítica.
- Los workflows de dogfood, review y document: no se tocan.

## Diseño

### Archivos

| Acción | Ruta | Responsabilidad |
| --- | --- | --- |
| crear | `package.json` | Raíz privada, `"type": "module"`, `workspaces: ["apps/*", "packages/*"]`, `engines.node: ">=22.12"`, scripts y dependencias de desarrollo compartidas |
| crear | `package-lock.json` | Lo genera `npm install`; se commitea (el CI usa `npm ci`) |
| crear | `vitest.config.ts` | Configuración raíz de Vitest con un proyecto por paquete y app; condición de resolución `source` |
| crear | `playwright.config.ts` | E2E: carpeta `e2e/`, solo Chromium, levanta el build de la web en el puerto 4173, informe JUnit en `reports/e2e-junit.xml` |
| crear | `e2e/tsconfig.json` | Tipos de los tests E2E (extiende la base, `noEmit`, tipos de Node) |
| crear | `e2e/home.e2e.ts` | Test E2E de la página de inicio |
| crear | `tooling/tsconfig.json` | Tipos de los tests de configuración del repo (`noEmit`, tipos de Node) |
| crear | `tooling/root-scripts.test.ts` | Test del contrato de scripts de la raíz (ADR 0010) |
| crear | `tooling/lint-engine-purity.test.ts` | Test de la regla de motor puro del ESLint |
| crear | `packages/engine/package.json` | `@ctu/engine`, `exports` con condiciones `types`, `source` y `default` (ver Interfaces), script `build: tsc -b` |
| crear | `packages/engine/tsconfig.json` | Extiende la base; `composite`, `module`/`moduleResolution` `NodeNext`, `rootDir: "."`, `outDir: "dist"`, incluye `src` y `test` |
| crear | `packages/engine/src/index.ts` | Export mínimo `ENGINE_VERSION` |
| crear | `packages/engine/test/index.test.ts` | Test del export |
| crear | `packages/data/package.json`, `tsconfig.json`, `src/index.ts`, `test/index.test.ts` | Igual que `engine`, con `@ctu/data` y `DATA_VERSION` |
| crear | `apps/api/package.json` | `@ctu/api`; dependencias `fastify`, `@fastify/cors`, `@ctu/engine`, `@ctu/data`; script `dev` |
| crear | `apps/api/tsconfig.json` | Extiende la base; `NodeNext`, `noEmit`, `customConditions: ["source"]`, tipos de Node, incluye `src` y `test` |
| crear | `apps/api/vercel.json` | `buildCommand`: compila los paquetes internos antes de que Vercel empaquete la función |
| crear | `apps/api/src/index.ts` | Punto de entrada que detecta Vercel: arma la app y llama a `listen({ port: 3000 })` con callback |
| crear | `apps/api/src/build-app.ts` | `buildApp`: instancia de Fastify con CORS y `GET /salud`; no escucha (los tests usan `inject`) |
| crear | `apps/api/src/cors-origins.ts` | Lee la configuración de orígenes permitidos de las variables de entorno y decide si un origen está permitido |
| crear | `apps/api/test/health.test.ts` | Tests de `/salud` |
| crear | `apps/api/test/cors.test.ts` | Tests de CORS y de la configuración de orígenes |
| crear | `apps/web/package.json` | `@ctu/web`; dependencias `react`, `react-dom`, `@ctu/engine`; scripts `dev`, `build` (`vite build`), `preview` |
| crear | `apps/web/tsconfig.json` | Extiende la base; `moduleResolution: "Bundler"`, `jsx: "react-jsx"`, `lib` con DOM, `noEmit`, `customConditions: ["source"]`, incluye `src`, `test` y `vite.config.ts` |
| crear | `apps/web/vite.config.ts` | Plugin de React; condición `source` en `resolve.conditions` |
| crear | `apps/web/index.html` | `lang="es-UY"`, `<title>Comparador de transporte</title>`, raíz `#root` |
| crear | `apps/web/src/main.tsx` | Monta `<HomePage />` en `#root` |
| crear | `apps/web/src/HomePage.tsx` | Página provisional (ver Textos) |
| crear | `apps/web/test/build.test.ts` | Test del build de producción de la web |
| modificar | `eslint.config.js` | `projectService.allowDefaultProject` para los archivos de configuración de la raíz (`vitest.config.ts`, `playwright.config.ts`); ninguna regla se desactiva |
| modificar | `testing.config.json` | Quita `_estado` y `dogfood._nota` "propuesta"; `e2e.comando` pasa a `npx playwright test` (el informe lo fija `playwright.config.ts`); `dogfood.playwright_cli` sigue igual (T15) |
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
// "exports": { ".": { "types": "./dist/src/index.d.ts", "source": "./src/index.ts", "default": "./dist/src/index.js" } }

// apps/api/src/cors-origins.ts
export interface CorsOriginsConfig {
  readonly exact: readonly string[]          // orígenes exactos, p. ej. 'https://transport-web-andresiglesias1996.vercel.app'
  readonly previewPattern: RegExp | null     // previews; anclada con ^ y $
}
export const DEFAULT_DEV_ORIGINS: readonly string[] // ['http://localhost:5173', 'http://localhost:4173']
/** Lee CORS_ALLOWED_ORIGINS (lista separada por comas) y CORS_PREVIEW_ORIGIN_PATTERN. Sin variables: DEFAULT_DEV_ORIGINS y sin patrón. */
export function readCorsOriginsConfig(env: Readonly<Record<string, string | undefined>>): CorsOriginsConfig
/** true si el origen coincide exacto con un elemento de exact o con previewPattern. undefined → false. */
export function isAllowedOrigin(origin: string | undefined, config: CorsOriginsConfig): boolean

// apps/api/src/build-app.ts
import type { FastifyInstance } from 'fastify'
export interface AppOptions {
  readonly cors: CorsOriginsConfig
  readonly logger?: boolean   // por defecto false
}
export interface HealthResponse {
  readonly estado: 'ok'
  readonly versiones: { readonly motor: string; readonly datos: string }
}
export function buildApp(options: AppOptions): FastifyInstance

// apps/web/src/HomePage.tsx
export function HomePage(): React.JSX.Element
```

Contrato de la API:

| Ruta | Respuesta | Cabeceras |
| --- | --- | --- |
| `GET /salud` | `200`, `HealthResponse` en JSON: `{ "estado": "ok", "versiones": { "motor": "0.1.0", "datos": "0.1.0" } }` | `Content-Type: application/json; charset=utf-8`; `Access-Control-Allow-Origin: <origen>` solo si `isAllowedOrigin` da `true` |
| Otra ruta | `404` de Fastify | — |

Variables de entorno de `transport-api` en Vercel (son configuración, no secretos):

| Variable | Valor | Entorno |
| --- | --- | --- |
| `CORS_ALLOWED_ORIGINS` | `https://transport-web-andresiglesias1996.vercel.app,https://transport-web-mocha.vercel.app` | Production y Preview |
| `CORS_PREVIEW_ORIGIN_PATTERN` | `^https://transport-[a-z0-9-]+-andresiglesias1996\.vercel\.app$` | Preview |

Scripts de la raíz:

| Script | Comando |
| --- | --- |
| `lint` | `eslint .` |
| `format` | `prettier --write .` |
| `format:check` | `prettier --check .` |
| `typecheck` | `tsc -b packages/engine packages/data apps/api apps/web e2e tooling` |
| `test` | `vitest run` |
| `test:e2e` | `playwright test` |
| `build` | `npm run build --workspaces --if-present` |

Textos clave de la página provisional:

| Dónde | Texto |
| --- | --- |
| `<title>` y `<h1>` | Comparador de transporte |
| Párrafo | Estamos armando la web que te dice qué medio de transporte te conviene en Uruguay. |
| Pie | `Motor ${ENGINE_VERSION}` (por ejemplo, "Motor 0.1.0") |

### Flujo de datos

1. **Desarrollo y tests:** Vite, Vitest y TypeScript resuelven `@ctu/engine` y `@ctu/data` con la condición `source`, así que leen el
   TypeScript fuente y no hace falta compilar los paquetes antes de probar, tipar o lintear.
2. **Typecheck:** `tsc -b` compila los paquetes (`composite`, emiten `dist/`) y tipa las apps, `e2e` y `tooling` sin emitir.
3. **Web en Vercel:** el proyecto `transport-web` corre `npm install` en la raíz del workspace y `vite build` en `apps/web`; Vite toma los
   paquetes desde `source` y los mete en el bundle.
4. **API en Vercel:** el proyecto `transport-api` corre el `buildCommand` de `apps/api/vercel.json`
   (`npm run build --workspace @ctu/engine --workspace @ctu/data`), que deja `dist/` en cada paquete. Vercel detecta `src/index.ts`,
   lo tipa y lo empaqueta como una Vercel Function; en runtime Node resuelve los paquetes por la condición `default` (`dist/`).
5. **Pedido a `/salud`:** el navegador manda `Origin`; `@fastify/cors` llama a `isAllowedOrigin`; si da `true` agrega
   `Access-Control-Allow-Origin` con ese origen; `/salud` arma `HealthResponse` con `ENGINE_VERSION` y `DATA_VERSION`.

### Errores y casos borde

| Situación | Comportamiento esperado |
| --- | --- |
| Pedido sin `Origin` (curl, el mismo sitio) | Se responde normal y sin `Access-Control-Allow-Origin` |
| `Origin` no permitido | Se responde normal y sin `Access-Control-Allow-Origin` (el navegador lo bloquea); no es un error del servidor |
| `Origin` que contiene un origen permitido pero termina en otro dominio (`https://transport-web-andresiglesias1996.vercel.app.ejemplo.com`) | No permitido (comparación exacta y patrón anclado) |
| `CORS_ALLOWED_ORIGINS` con espacios o elementos vacíos (`" https://a.uy , ,https://b.uy "`) | Se recortan los espacios y se descartan los vacíos: `['https://a.uy', 'https://b.uy']` |
| `CORS_PREVIEW_ORIGIN_PATTERN` sin `^` al inicio o sin `$` al final | `readCorsOriginsConfig` lanza `Error` con un mensaje que nombra la variable: la API no arranca con un patrón inseguro |
| `CORS_PREVIEW_ORIGIN_PATTERN` que no es una expresión regular válida | `readCorsOriginsConfig` lanza `Error` con un mensaje que nombra la variable |
| `listen` falla al arrancar | Se registra el error y el proceso termina con código 1 |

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
| `@types/node` | ^22 (la última 22.x) | raíz (dev) | Tipos de Node 22; Vercel tipa la API y lo necesita |
| `fastify` | 5.12.8 | `apps/api` | API |
| `@fastify/cors` | 11.4.3 | `apps/api` | CORS (v11 es la de Fastify 5) |
| `react`, `react-dom` | 19.3.1 | `apps/web` | Interfaz |
| `@types/react`, `@types/react-dom` | la última 19.x | `apps/web` (dev) | Tipos de React |
| `vite` | 8.4.0 | `apps/web` (dev) | Build y servidor de desarrollo |
| `@vitejs/plugin-react` | 6.3.0 | `apps/web` (dev) | Plugin de React (pide `vite ^8`) |

Versiones fijas, sin `^`, salvo los `@types/*` marcados. El desarrollador no agrega otras.

### Decisiones de implementación

| Decisión | Elegido | Por qué |
| --- | --- | --- |
| Cómo se consumen los paquetes internos | Condición `source` para desarrollo, tests, tipos y Vite; `dist/` compilado para Node en runtime | La prueba de despliegue mostró que la función de Vercel no compila el TypeScript de los paquetes (`ERR_MODULE_NOT_FOUND`) y que con `dist/` funciona; `source` evita compilar antes de cada test o lint |
| Build de la API en Vercel | `buildCommand` en `apps/api/vercel.json` que compila los paquetes | Forma probada; queda versionada en el repo y no en el panel |
| Arranque de la API | `app.listen({ port: 3000 }, callback)`, sin `await` ni `host` | Con `await app.listen({ port: PORT, host: '0.0.0.0' })` la función no terminaba de iniciar en Vercel; esta es la forma de la guía de Vercel y la que funcionó |
| Separar `build-app.ts` de `index.ts` | `buildApp` no escucha; `index.ts` escucha | Los tests usan `app.inject` sin abrir puertos; el nombre evita `app.ts`, que Vercel tomaría como punto de entrada |
| Orígenes de CORS | Lista exacta + un patrón anclado para previews, por variables de entorno | Los previews tienen URL distintas en cada despliegue; el README de `@fastify/cors` exige anclar las expresiones |
| Patrón de previews | `^https://transport-[a-z0-9-]+-andresiglesias1996\.vercel\.app$` | Las URL de preview de los dos proyectos empiezan con `transport-` y terminan con el alcance de la cuenta, que solo puede crear quien la tiene |
| Tests del build y de ESLint en `tooling/` y en `apps/web/test` | Vitest | `validate-tests` lee el JUnit de Vitest; así cada criterio tiene su test con `E-n` |
| E2E en el validador | `validate.ps1` suma el JUnit de Playwright | Sin esto el escenario E2E figura como "no ejecutado" aunque pase |
| Typecheck | `tsc -b` con los proyectos listados | Las apps no son `composite` (no emiten) y no pueden ser referencias; `tsc -b` acepta varios proyectos como entrada |
| Vitest | Un `vitest.config.ts` raíz con `test.projects` (engine, data, api, web, tooling) en entorno `node`; `resolve.conditions` y `ssr.resolve.conditions` con `source` primero | Un solo comando desde la raíz, como espera `testing.config.json` |
| Protección de despliegues en Vercel | `transport-api` sin Vercel Authentication; `transport-web` con Vercel Authentication solo en los previews (aplicado el 2026-11-29) | La API sirve datos públicos y la llama el navegador de cualquier persona; los previews de la web son solo para revisar |

### Orden de implementación

1. Raíz: `package.json` con workspaces, scripts y dependencias de desarrollo; `npm install` genera el `package-lock.json`. Verificable: `npm ci` termina bien.
2. `packages/engine` y `packages/data` con su export y su `tsconfig.json`. Verificable: `npm run build --workspace @ctu/engine --workspace @ctu/data` deja `dist/src/index.js`.
3. `vitest.config.ts` y los tests de los paquetes. Verificable: `npm test` corre y genera `reports/junit.xml`.
4. `apps/api` (`cors-origins.ts`, `build-app.ts`, `index.ts`, `vercel.json`). Verificable: tests de la API en verde y `npm run dev --workspace @ctu/api` responde `/salud` en `localhost:3000`.
5. `apps/web` (Vite, `HomePage`) y su test de build. Verificable: `npm run build --workspace @ctu/web` y `preview` muestran la página.
6. `playwright.config.ts` y `e2e/home.e2e.ts`. Verificable: `npm run test:e2e` en verde.
7. `tooling/` (contrato de scripts y regla de motor puro), cambio en `eslint.config.js`. Verificable: `npm run lint -- --max-warnings=0`, `format:check` y `typecheck` en verde.
8. `testing.config.json`, `dependabot.yml`, `ci.yml` y `validate.ps1`. Verificable: el PR corre los jobs `Lint` y `Tests` de verdad y `validate.ps1 all -Spec SPEC-001` incluye el E2E.
9. En el PR: revisar los previews de Vercel (ver "Verificación en el PR").

## Pantallas

No aplica: la única pantalla es una página de inicio provisional (título, un párrafo y la versión del motor), sin datos ni interacción,
que se reemplaza con la primera pantalla real. `design-screens` exige el sistema de diseño, que llega con #21. Los textos están en Diseño.

## Alternativas evaluadas

| Alternativa | A favor | En contra | Elegida |
| --- | --- | --- | --- |
| Paquetes exportan solo TypeScript fuente | Lo más simple; sin build de paquetes | Falla en la función de Vercel (`ERR_MODULE_NOT_FOUND`, prueba del 2026-11-29) | No |
| Paquetes exportan solo `dist/` | Funciona en Vercel | Hay que compilar antes de cada test, lint o typecheck; el lint falla en un clon limpio | No |
| Condición `source` + `dist/` para runtime | Funciona en Vercel y no exige compilar para desarrollar | Dos caminos de resolución que mantener coherentes | **Sí** |
| Empaquetar la API con esbuild en un solo archivo | No depende de cómo resuelve Vercel | Paso de build y dependencia extra; la prueba no llegó a validarlo (falló por el arranque, no por el empaquetado) | No |

## Criterios de aceptación

- [ ] CA-1: El `package.json` raíz tiene los scripts `lint`, `format`, `format:check`, `typecheck` y `test` con los comandos de Diseño, y en el PR los jobs `Lint` y `Tests` del CI los corren (no el paso "no hay proyecto") y terminan en verde.
- [ ] CA-2: `GET /salud` responde `200`, `Content-Type: application/json; charset=utf-8` y el cuerpo `{ "estado": "ok", "versiones": { "motor": "0.1.0", "datos": "0.1.0" } }`, con las versiones leídas de `@ctu/engine` y `@ctu/data`.
- [ ] CA-3: El build de producción de la web genera un `index.html` con `<title>Comparador de transporte</title>` y un bundle que incluye el texto `Motor 0.1.0`, leído de `@ctu/engine`.
- [ ] CA-4: Con `CORS_ALLOWED_ORIGINS=https://transport-web-andresiglesias1996.vercel.app` y el patrón de previews de Diseño:
  - `Origin: https://transport-web-andresiglesias1996.vercel.app` recibe `Access-Control-Allow-Origin` con ese valor;
  - `Origin: https://transport-mkle7psyg-andresiglesias1996.vercel.app` (preview) lo recibe;
  - `Origin: https://ejemplo.com` y `Origin: https://transport-web-andresiglesias1996.vercel.app.ejemplo.com` no lo reciben.
- [ ] CA-5: La configuración de CORS recorta espacios y vacíos de la lista, usa `http://localhost:5173` y `http://localhost:4173` si no hay variables, y no arranca con un patrón sin `^`/`$` o inválido.
- [ ] CA-6: Para un archivo de `packages/engine`, la configuración de ESLint marca como error el uso de `fetch` (regla de motor puro del ADR 0010); para un archivo de `apps/web`, no.
- [ ] CA-7: Con Playwright, la página de inicio servida por `vite preview` en el puerto 4173 muestra el encabezado "Comparador de transporte" y el texto "Motor 0.1.0".

## Verificación en el PR

No se puede automatizar en el CI (necesita la cuenta de Vercel); la revisa la persona antes de mergear:

- El preview de `transport-web` muestra la página de inicio.
- El preview de `transport-api` responde `GET /salud` con `200` y el cuerpo de CA-2.

## Plan de pruebas

### Análisis de impacto

| Parte | Qué cambia | Tests existentes afectados | Tests nuevos (tipo) |
| --- | --- | --- | --- |
| Motor (`packages/engine`) | Paquete nuevo con un export | Ninguno (no hay tests) | unit |
| Datos (`packages/data`) | Paquete nuevo con un export | Ninguno | unit |
| API (`apps/api`) | App nueva: `/salud` y CORS | Ninguno | integration (con `inject`), unit |
| Pantallas (`apps/web`) | Página provisional | Ninguno | integration (build de Vite), e2e |
| Servicios externos | Vercel (despliegue) | Ninguno | No aplica: se verifica en el PR |
| Configuración del repo | Scripts, ESLint, validador | Ninguno | integration (`tooling/`) |

### Escenarios

| ID | Escenario | Tipo | Datos de entrada | Resultado esperado | Cubre | Oráculo |
| --- | --- | --- | --- | --- | --- | --- |
| E-1 | Scripts de la raíz | integration | `package.json` raíz | `lint` = `eslint .`, `format:check` = `prettier --check .`, `format` = `prettier --write .`, `typecheck` empieza con `tsc -b`, `test` = `vitest run` | CA-1 | ADR 0010 (tabla de scripts) |
| E-2 | Exports de los paquetes | unit | `import { ENGINE_VERSION } from '@ctu/engine'` y `import { DATA_VERSION } from '@ctu/data'` | `'0.1.0'` y `'0.1.0'` | CA-2, CA-3 | Diseño (Interfaces) |
| E-3 | `/salud` responde | integration | `buildApp({ cors: { exact: [], previewPattern: null } })`, `inject GET /salud` | Status `200`, `content-type` `application/json; charset=utf-8`, cuerpo `{ estado: 'ok', versiones: { motor: '0.1.0', datos: '0.1.0' } }` | CA-2 | Diseño (contrato de la API) |
| E-4 | Ruta inexistente | integration | `inject GET /no-existe` | Status `404` | CA-2 | Comportamiento por defecto de Fastify |
| E-5 | CORS: web de producción | integration | `inject GET /salud` con `Origin: https://transport-web-andresiglesias1996.vercel.app` y la config de CA-4 | Cabecera `access-control-allow-origin` = `https://transport-web-andresiglesias1996.vercel.app` | CA-4 | CA-4 |
| E-6 | CORS: preview | integration | `Origin: https://transport-mkle7psyg-andresiglesias1996.vercel.app` | Cabecera `access-control-allow-origin` con ese origen | CA-4 | CA-4 y URL real del preview de la prueba del 2026-11-29 |
| E-7 | CORS: origen ajeno | integration | `Origin: https://ejemplo.com` | Sin cabecera `access-control-allow-origin`; status `200` | CA-4 | CA-4 |
| E-8 | CORS: dominio que imita al permitido | integration | `Origin: https://transport-web-andresiglesias1996.vercel.app.ejemplo.com` | Sin cabecera `access-control-allow-origin` | CA-4 | README de `@fastify/cors` (expresiones ancladas) |
| E-9 | CORS: pedido sin `Origin` | integration | `inject GET /salud` sin `Origin` | Status `200` y sin cabecera `access-control-allow-origin` | CA-4 | Errores y casos borde |
| E-10 | Config sin variables | unit | `readCorsOriginsConfig({})` | `exact` = `['http://localhost:5173', 'http://localhost:4173']`, `previewPattern` = `null` | CA-5 | Diseño (`DEFAULT_DEV_ORIGINS`) |
| E-11 | Config con espacios y vacíos | unit | `CORS_ALLOWED_ORIGINS=" https://a.uy , ,https://b.uy "` | `exact` = `['https://a.uy', 'https://b.uy']` | CA-5 | Errores y casos borde |
| E-12 | Patrón sin anclar | unit | `CORS_PREVIEW_ORIGIN_PATTERN="https://transport-.*"` | Lanza `Error` cuyo mensaje contiene `CORS_PREVIEW_ORIGIN_PATTERN` | CA-5 | Errores y casos borde |
| E-13 | Patrón inválido | unit | `CORS_PREVIEW_ORIGIN_PATTERN="^https://(transport$"` | Lanza `Error` cuyo mensaje contiene `CORS_PREVIEW_ORIGIN_PATTERN` | CA-5 | Errores y casos borde |
| E-14 | `isAllowedOrigin` sin origen | unit | `isAllowedOrigin(undefined, { exact: ['https://a.uy'], previewPattern: null })` | `false` | CA-4 | Diseño (Interfaces) |
| E-15 | Regla de motor puro | integration | `new ESLint().calculateConfigForFile('packages/engine/src/index.ts')` y lo mismo para `apps/web/src/main.tsx` | En `engine`, `no-restricted-globals` en nivel error e incluye `fetch`; en `web`, la regla no incluye `fetch` | CA-6 | `eslint.config.js` y ADR 0010 |
| E-16 | Build de la web | integration | `build()` de Vite sobre `apps/web` a una carpeta temporal | `index.html` contiene `<title>Comparador de transporte</title>`; algún `.js` de `assets/` contiene `Motor ` y `0.1.0` | CA-3 | Textos clave de Diseño |
| E-17 | Página de inicio en el navegador | e2e | `vite preview` en `http://localhost:4173` | Encabezado de nivel 1 "Comparador de transporte" visible y texto "Motor 0.1.0" visible | CA-7 | Textos clave de Diseño |

Los tests llevan el ID en el nombre: `it('E-3 /salud responde 200 con las versiones', …)`.
Mutation testing: no aplica en esta SPEC (el motor no tiene reglas; Stryker llega con la primera, ver Fuera de alcance).

## Riesgos

- **Vercel Hobby es solo para uso no comercial:** se arranca ahí por decisión de la persona; antes de monetizar hay que pasar a Pro.
- **Protección de los despliegues:** decidida por la persona y aplicada (ver Decisiones de implementación).
- **Git sin conectar en `transport-web` y `transport-api`:** el conector de Vercel no pudo vincular el repo (`repo_not_found`). La persona importó el repo desde el panel como un tercer proyecto, `comparador-transporte-uy` (raíz del repo, sin framework). Hay que dejar dos proyectos vinculados al repo con las raíces de Diseño; hasta entonces no hay previews por PR.
- **Arranque en frío** de la API: sin medir; se mide con el primer despliegue (método en la investigación).
- **Región `iad1`:** la función corre en EE. UU. este; no se verificó si Hobby permite una región más cercana a Uruguay.
- **TypeScript 6.0.3:** cuando typescript-eslint soporte la 7, Dependabot la va a proponer; hay que revisar que pase el lint.

## Notas de la wiki afectadas

Notas que probablemente cambien cuando esto se implemente (las actualiza la Action de documentación al mergear):

- `vaults/technical/architecture.md` (pasa de planificada a real en la estructura del repo)
- `vaults/technical/technical-pending.md` (T9 y T11)
- `vaults/technical/testing/strategy.md` y la skill `validate-tests` (lee el JUnit de E2E)
- `vaults/technical/decisions/0009-stack-react-fastify-vercel-neon.md` (riesgos verificados)
- `vaults/technical/testing/strategy.md` (stack de tests confirmado)

## Cambios durante el desarrollo

Cuando la SPEC aprobada resulta no viable o aparece una regla de negocio nueva. El desarrollo se detiene hasta que una persona decide;
la SPEC se actualiza y se vuelve a aprobar antes de continuar.

| # | Problema | Alternativas | Decisión | Aprobado por |
| --- | --- | --- | --- | --- |

## Evidencia de pruebas

La completa el trabajo de tests (skill `develop`, ADR 0014): un renglón por escenario del plan en cada tabla.
Un cambio no está terminado porque el código funcione: tiene que haber evidencia de que cada escenario se probó.

### Rojo (antes de implementar)

Cada test escrito antes del código y por qué falla. Un test `screen` sobre el prototipo aprobado puede pasar desde el inicio:
se anota `pasa: protege el prototipo`.

| Escenario | Test automatizado | Falla con |
| --- | --- | --- |

### Verde (después de implementar)

| Escenario | Test automatizado | Resultado | Ejecución |
| --- | --- | --- | --- |

Resultado: `pasa` o `no aplica: <motivo>` (el motivo lo aprueba la persona al revisar el PR). Ejecución: comando local o enlace al CI.

Cobertura: líneas N% · ramas N%
Mutation score: N% (umbral N%)

Mutantes vivos y su justificación (o "Ninguno"):

## Desviaciones

Completa el desarrollo: diferencias menores de implementación que no cambian requisitos, diseño, criterios ni reglas
(esas van en "Cambios durante el desarrollo"). "Ninguna" si no hubo.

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
| ADR | |
| Páginas de la wiki modificadas | |

Lo que no corresponde se marca "No aplica" (no se deja vacío).

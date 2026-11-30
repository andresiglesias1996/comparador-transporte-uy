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
8. La API acepta pedidos del navegador solo desde el dominio de la web y de sus previews (CORS).
9. Hay dos proyectos de Vercel (`transport-web` con raíz `apps/web` y `transport-api` con raíz `apps/api`) que despliegan producción
   desde `main` y un preview por PR.
10. Dependabot revisa también las dependencias de npm.

## Fuera de alcance

- Sistema de diseño, Tailwind, shadcn/ui y la galería de prototipos (#21).
- Esquema y contenido de `packages/data` (#20).
- Reglas de cálculo en `packages/engine` (y su mutation testing con Stryker).
- Rutas de la API que no sean `/salud` (ruteo, datos).
- Base de datos (Neon), dominio propio y analítica.
- Los workflows de dogfood, review y document: no se tocan, salvo que un check obligatorio lo exija.

## Diseño

**Pendiente:** se cierra cuando termine la investigación de T9 y T11 (cómo corre Fastify en Vercel, monorepo con dos proyectos,
paquetes internos y CORS) y se elijan las versiones de las dependencias.

## Pantallas

No aplica: la única pantalla es una página de inicio provisional (el nombre de la web y un texto de "en construcción"), sin datos ni
interacción, que se reemplaza con la primera pantalla real. `design-screens` exige el sistema de diseño, que llega con #21.

## Alternativas evaluadas

| Alternativa | A favor | En contra | Elegida |
| --- | --- | --- | --- |
| Pendiente (con la investigación de T9 y T11) | | | |

## Criterios de aceptación

- [ ] CA-1: En un clon limpio, `npm ci` y luego `npm run lint -- --max-warnings=0`, `npm run format:check`, `npm run typecheck` y `npm test` terminan con código 0.
- [ ] CA-2: `npm test` genera `reports/junit.xml` y `run-tests.ps1` lo lee sin error.
- [ ] CA-3: `GET /salud` en la API responde `200` con `{ "estado": "ok" }` y `Content-Type: application/json`.
- [ ] CA-4: La web construida (`npm run build --workspace apps/web` y `preview` en el puerto 4173) muestra un título con el nombre de la web.
- [ ] CA-5: Un pedido a la API con `Origin` igual al dominio de la web o de un preview recibe `Access-Control-Allow-Origin` con ese origen; con `Origin: https://ejemplo.com` no lo recibe.
- [ ] CA-6: `apps/web` y `apps/api` importan un export de `packages/engine` y de `packages/data`, y el typecheck lo verifica.
- [ ] CA-7: El linter rechaza un `fetch` dentro de `packages/engine` (la regla de motor puro del ADR 0010 funciona).
- [ ] CA-8: En un PR, los checks `Lint` y `Tests` corren de verdad (no el paso "no hay proyecto") y pasan, incluido el E2E.
- [ ] CA-9: Los dos proyectos de Vercel publican un preview del PR; en el de la API, `/salud` responde `200`.

## Plan de pruebas

**Pendiente:** se cierra con el diseño.

## Riesgos

- **Vercel Hobby es solo para uso no comercial:** se arranca ahí por decisión de la persona; antes de monetizar hay que pasar a Pro.
- **Fastify como Vercel Function:** el adaptador, la duración y el arranque en frío se definen con la investigación de T9.
- **Paquetes internos en el build de Vercel:** si un proyecto no ve `packages/*`, el build falla; se define con T11.
- **Crear los proyectos de Vercel lo hace una persona** (acceso a la cuenta): CA-9 depende de eso.

## Notas de la wiki afectadas

Notas que probablemente cambien cuando esto se implemente (las actualiza la Action de documentación al mergear):

- `vaults/technical/architecture.md` (pasa de planificada a real en la estructura del repo)
- `vaults/technical/technical-pending.md` (T9 y T11)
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

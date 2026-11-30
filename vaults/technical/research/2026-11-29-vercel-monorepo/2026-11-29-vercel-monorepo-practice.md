---
titulo: "Despliegue de monorepo en Vercel: práctica"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-29
responsable: agente investigador
relacionados:
  - "[[2026-11-29-vercel-monorepo-synthesis]]"
  - "[[0009-stack-react-fastify-vercel-neon]]"
  - "[[architecture]]"
---

# Despliegue de monorepo en Vercel: práctica

Los problemas que más aparecen al desplegar un monorepo npm workspaces en Vercel con dos proyectos son: el paquete interno no se resuelve en el build de Vercel aunque funcione en local, y el build de un proyecto se dispara por cambios en el otro. Los hilos encontrados casi nunca tienen solución confirmada; los que la tienen la dan como workaround puntual (por ejemplo, incluir archivos fuera del Root Directory, o pasar la ruta del Ignored Build Step a la carpeta del proyecto). Para una API Fastify, las fuentes de práctica verificadas no traen un caso de ESM/CommonJS resuelto en un monorepo; sólo un patrón general de imports sin extensión que falla en Vercel.

## Hallazgos

- Un proyecto Next.js con npm workspaces y Turborepo falló en el deploy de Vercel con `Module not found` para un paquete interno (`@repo/script`), aunque el build local andaba. Agregar el paquete como dependencia directa hizo que Vercel intentara bajarlo del registro npm. Un preinstall que compilaba el paquete no ayudó. Sin solución marcada como aceptada; se sugirió declarar `workspaces` en la raíz (ya existía en el caso). Reportes del 14 de agosto y 6 de septiembre de 2024. [1]
- En un monorepo con Lerna y Yarn workspaces, Vercel no encontró un paquete hermano (`@project/gql`) aunque el build local funcionaba. Se probó Root Directory en la app y "Include source files outside of the Root Directory", sin éxito. El hilo está cerrado y sin respuesta, con reportes entre 2020 y 2024. [2]
- Un backend Fastify/Node en `apps/backend/api/index.ts` de un Turborepo falló en runtime con `Cannot find module` para un paquete del workspace (`@recalio/db`) dentro de `/var/task`. El autor pidió reproducción mínima; no hay fix publicado en el hilo (enero de 2025). [3]
- Vercel documenta que el punto de entrada de Fastify puede llamarse `app`, `index` o `server` con extensión reconocida (.js, .ts, .mjs, .cjs, .mts, .cts), en la raíz o en `src/`. La guía no menciona monorepos, ESM/CJS ni límites de duración. Recomienda CLI 48.6.0 o superior para `vercel dev`. La guía también indica que los cron sólo corren en producción y que se protegen con `CRON_SECRET`. [4]
- Para evitar builds cruzados, la práctica común es un Ignored Build Step por proyecto con `git diff` acotado a la carpeta del proyecto (por ejemplo, `git diff HEAD^ HEAD --quiet -- ./packages/frontend/`). Según un resumen de búsqueda (no abierto), la ruta es relativa al Root Directory, así que el mismo comando puede funcionar en un proyecto y fallar en el otro. Esto queda sin verificar en la página oficial. [5]
- Un caso de dos proyectos sobre el mismo repo (Root Directories `./site` y `./kitchen`), cada uno con su `git diff`, mostró que un commit en una carpeta reconstruía los dos proyectos. No se encontró causa confirmada; el hilo pide una reproducción mínima sin resolución. Quien no usa workspaces no tiene la opción "Skip deployments when there are no changes". [5]
- Un error `ERR_MODULE_NOT_FOUND` en una API (Hono) desplegada en Vercel, con imports relativos sin extensión, se atribuyó a que el resolutor de módulos necesita extensiones explícitas (`./server/file.js`). No está confirmado que lo resolviera. El caso tampoco es un monorepo. [6]
- Un error `ERR_REQUIRE_ESM` en funciones serverless aparece cuando un build CommonJS hace `require()` de un paquete sólo ESM. Una respuesta sugiere `tsc-esm-fix` tras `tsc` para agregar extensiones en la salida ESM; un post de terceros (no Vercel) propone `import()` dinámico. Reportes de Node 22 mencionan que `require()` de ESM sigue fallando en algunos casos. Fuentes sólo vistas en búsqueda, no abiertas: sin verificar.
- Un Fastify servido desde `/dist` con `npm run start:server` dio "This Serverless Function has crashed" (diciembre de 2025). No hay diagnóstico ni respuesta en el hilo. [7]

## Contradicciones o dudas

- La documentación de Fastify para serverless muestra CommonJS (`require`, `module.exports`); la guía de Vercel para Fastify no fija el módulo. Un ejemplo antiguo de Vercel usa ESM. No hay una fuente de práctica que diga cuál usar con `"type": "module"` en workspaces.
- Sobre `tsc -b` y project references entre paquetes internos: la búsqueda devolvió un artículo de Turborepo que recomienda evitarlas y compilar con `tsc` o consumir la fuente desde la app que transpila. No se abrió; no se afirma nada de ese artículo más que su existencia.
- Los hilos de workspaces sugieren que el problema es el alcance de los archivos incluidos (Root Directory y "include files outside root"), pero las fuentes no lo confirman como causa.

## Limitaciones

- No se encontró práctica verificada sobre CORS con previews de Vercel, ni sobre arranque en frío o timeouts de funciones Fastify en monorepo. Quedan sin cubrir.
- No se encontró un repo de ejemplo abierto y verificado de Fastify + monorepo npm workspaces en Vercel. Un repo de ejemplo de yarn workspaces (`gbibeaul/vercel-monorepo`) aparece en búsqueda, no fue abierto, y se advierte que puede estar desactualizado.
- Plantillas vistas en búsqueda y no abiertas: `vite-fastapi-starter` (Python, no aplica) y la plantilla "fastify-serverless-function" de Vercel (no abierta).
- Los artículos de Turborepo sobre project references, y la discusión de Nx sobre paquetes TS en monorepos, aparecieron en búsqueda pero no fueron abiertos. Quedan como sin verificar.
- ERR_REQUIRE_ESM: los hilos de Vercel (1851, 26471) aparecieron en búsqueda pero no se abrieron. Sin verificar.
- Un patrón inferido, no verificado en fuentes: con `verbatimModuleSyntax` y ESM, los imports relativos del paquete de la API y de los paquetes internos necesitan extensión `.js` como en el caso de Hono. Conviene probarlo en el repo antes de asumirlo.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Vercel Community: Next.js in a monorepo, resolving internal packages](https://community.vercel.com/t/next-js-in-a-monorepo-resolving-internal-packages/579) | Paquete interno no resuelto en el build de Vercel con npm workspaces | 2024-08 / 2024-09 | 2026-11-29 |
| 2 | [GitHub vercel/vercel Discussions #5289: linking local sibling package in monorepo](https://github.com/vercel/vercel/discussions/5289) | Paquete hermano no encontrado en Lerna/Yarn; sin resolver | 2020-10 a 2024-02 | 2026-11-29 |
| 3 | [Vercel Community: deploy Turborepo project with api folder on Vercel](https://community.vercel.com/t/deploy-turborepo-project-with-api-folder-on-vercel/4609) | API en carpeta de Turborepo no encuentra paquete del workspace en runtime | 2025-01 | 2026-11-29 |
| 4 | [Vercel KB: Ship a Fastify app on Vercel](https://vercel.com/kb/guide/ship-a-fastify-app-on-vercel) | Nombres de entry point, CLI 48.6.0, cron con CRON_SECRET | sin fecha visible | 2026-11-29 |
| 5 | [Vercel Community: Ignored build step only build if changes in a folder not working](https://community.vercel.com/t/ignored-build-step-only-build-if-there-are-changes-in-a-folder-not-working/1787) | Dos proyectos reconstruyen con un cambio en una sola carpeta; sin causa confirmada | 2024-11-01 | 2026-11-29 |
| 6 | [Vercel Community: Hono API crashes with ERR_MODULE_NOT_FOUND](https://community.vercel.com/t/hono-api-on-vercel-crashes-with-err-module-not-found-when-importing-server-files/35901) | Sospecha de extensiones explícitas en imports ESM; sin confirmar | 2026-03-10 / 2026-03-11 | 2026-11-29 |
| 7 | [Vercel Community: Deployed my Turborepo app, 500 error, serverless function crashed](https://community.vercel.com/t/deployed-my-turborepo-app-but-getting-a-500-error-this-serverless-function-has-crashed/29869) | Fastify desde /dist falla en Vercel; sin respuesta | 2025-12-14 | 2026-11-29 |

---
titulo: "Monorepo y Fastify en Vercel: síntesis"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-29
responsable: Andrés
relacionados:
  - "[[2026-11-29-vercel-monorepo-official]]"
  - "[[2026-11-29-vercel-monorepo-data]]"
  - "[[2026-11-29-vercel-monorepo-practice]]"
  - "[[0009-stack-react-fastify-vercel-neon]]"
  - "[[technical-pending]]"
  - "[[architecture]]"
---

# Monorepo y Fastify en Vercel: síntesis

Responde T9 y T11 de [[technical-pending]]. **Fastify corre en Vercel sin configuración** como una Vercel Function, y Hobby alcanza para el MVP
(300 s por función, 2 GB, 1.000.000 de invocaciones al mes). Un monorepo con npm workspaces funciona como **un proyecto de Vercel por carpeta**.
El riesgo real es otro: **los paquetes internos (`packages/*`) a veces no aparecen en el build o en la función desplegada**, y los casos
reportados no tienen una solución confirmada. Hay que probarlo con un despliegue antes de construir encima.

Notas de los investigadores: [[2026-11-29-vercel-monorepo-official]] · [[2026-11-29-vercel-monorepo-data]] · [[2026-11-29-vercel-monorepo-practice]]

## Lo que coincide

| Tema | Dato | Fuente |
| --- | --- | --- |
| Fastify en Vercel | Sin build command; el archivo de entrada se llama `app`, `index` o `server` (`.ts`, `.mts`, `.js`…), en la raíz del proyecto o en `src/` | Vercel [1][2] |
| Límites Hobby | 300 s por función (por defecto y máximo), 2 GB de memoria, bundle 250 MB, cuerpo 4,5 MB, región `iad1` | Vercel [4][5] |
| Cuotas Hobby | 1.000.000 de invocaciones, 4 h de CPU activa, 100 GB de transferencia, 100 despliegues por día, 1 build a la vez | Vercel [5][12] |
| Plan Pro | USD 20 por miembro al mes, 1 TB de transferencia incluido | Vercel [14] |
| Términos Hobby | Solo uso personal o no comercial; no conecta repos de organizaciones de GitHub (el repo es de una cuenta personal: sirve) | Vercel [11][13] |
| Monorepo | Un proyecto por carpeta con Root Directory; opción "Include source files outside of the Root Directory" para leer `packages/*` | Vercel [3][6] |
| Builds de más | Vercel saltea un proyecto sin cambios si el repo usa workspaces, está en GitHub y cada paquete declara sus dependencias internas | Vercel [6] |
| URL del otro proyecto | `relatedProjects` en `vercel.json` publica las URL de preview y producción de la otra app (`VERCEL_RELATED_PROJECTS`) | Vercel [6] |
| Caché de la CDN | Solo con `s-maxage` o `CDN-Cache-Control`; no cachea con `Authorization`, `set-cookie` o `private`; hasta 10 MB y 1 año | Vercel [9] |
| CORS | `@fastify/cors` v11 (Fastify 5); `origin` acepta lista, RegExp anclada (`^…$` con esquema) o función | README [10] |

## Contradicciones y dudas

- **Paquetes internos:** la documentación dice que alcanza con la opción de incluir archivos fuera del Root Directory [3]; tres casos de la
  comunidad (2020-2025) fallaron igual, en el build o en runtime (`Cannot find module` dentro de `/var/task`), sin solución aceptada [p1][p2][p3].
- **Archivo de entrada:** la guía oficial llama a `fastify.listen()` y no dice si hay que exportar la app [2]. Hay que confirmarlo con un despliegue.
- **ESM y extensiones:** un caso (Hono, no monorepo) atribuye `ERR_MODULE_NOT_FOUND` a imports sin extensión `.js` [p6]. No confirmado.
- **Ignored Build Step:** un caso con dos proyectos reconstruía los dos con cada commit [p5]. Con workspaces bien declarados no haría falta.
- **Duración en Hobby:** una versión vieja de la documentación decía 10 s; las páginas actuales dicen 300 s con Fluid compute [4].

## Versiones (registro de npm, 2026-11-29)

Fastify 5.12.8 · @fastify/cors 11.4.3 · Vite 8.4.0 · @vitejs/plugin-react 6.3.0 · React 19.3.1 · Vitest y @vitest/coverage-v8 5.1.2 ·
@playwright/test 1.65.1 · ESLint 10.16.0 · typescript-eslint 8.74.0 · eslint-plugin-react-hooks 7.1.1 · eslint-plugin-react-refresh 0.5.8 ·
eslint-config-prettier 10.1.9 · globals 17.14.0 · Prettier 3.10.1 · Node LTS: 22, 24 y 26 [data].

**TypeScript:** la última es la 7.0.2, pero typescript-eslint 8.74.0 declara `typescript >=4.8.4 <6.1.0` como dependencia par
(consulta al registro de npm, 2026-11-29). Con ESLint con tipos (ADR 0010) hay que quedarse en **TypeScript 6.0.3** hasta que typescript-eslint soporte la 7.

## Lo que falta

- Arranque en frío medido de Fastify en Vercel: no se publica; se mide con el primer despliegue (método en [[2026-11-29-vercel-monorepo-data]]).
- Si Hobby puede elegir una región más cercana a Uruguay que `iad1`.
- Un repo de ejemplo abierto con Fastify y npm workspaces en Vercel: no se encontró.
- Fecha de fin de soporte de Node 22 y 24.

## Propuestas para la base (no aplicadas)

1. En [[technical-pending]]: T9 y T11 pasan a "Hecho" con esta síntesis, con la salvedad de los paquetes internos (se confirma en la SPEC del esqueleto).
2. En [[0009-stack-react-fastify-vercel-neon]], "Riesgos": registrar que Hobby no admite repos de organizaciones y el riesgo de los paquetes internos.
3. Para la SPEC del esqueleto (#19):
   - Primer paso de implementación: desplegar `/salud` importando un paquete interno, antes de todo lo demás.
   - Que la API no dependa de que Vercel resuelva `packages/*` por su cuenta: empaquetar la función en un solo archivo, o compilar los paquetes antes del build.
   - Fijar TypeScript 6.0.3.
   - CORS con una función que acepte el dominio de producción de la web y los previews del proyecto (`relatedProjects` o un patrón anclado).

## Fuentes

| # | Fuente | Qué respalda |
| --- | --- | --- |
| 1 | [Vercel: Fastify on Vercel](https://vercel.com/docs/frameworks/backend/fastify) | Zero-config y archivos de entrada |
| 2 | [Vercel KB: Ship a Fastify app on Vercel](https://vercel.com/kb/guide/ship-a-fastify-app-on-vercel) | Pasos, `listen()`, Fluid compute |
| 3 | [Vercel: Monorepos FAQ](https://vercel.com/docs/monorepos/monorepo-faq) | Archivos fuera del Root Directory |
| 4 | [Vercel: Functions Limits](https://vercel.com/docs/functions/limitations) | Duración, memoria, bundle, región |
| 5 | [Vercel: Hobby Plan](https://vercel.com/docs/plans/hobby) | Cuotas y límites de Hobby; repos de organizaciones |
| 6 | [Vercel: Using Monorepos](https://vercel.com/docs/monorepos) | Un proyecto por carpeta, skipping, `relatedProjects` |
| 9 | [Vercel: CDN Cache](https://vercel.com/docs/caching/cdn-cache) | Cabeceras de caché y límites |
| 10 | [fastify/fastify-cors](https://github.com/fastify/fastify-cors) | Opciones de `origin` |
| 11 | [Vercel: Hobby Plan, límites](https://vercel.com/docs/plans/hobby) | Repos de organizaciones |
| 12 | [Vercel: Limits](https://vercel.com/docs/limits) | Despliegues por día y builds |
| 13 | [Vercel: Terms](https://vercel.com/legal/terms) | Uso no comercial en Hobby |
| 14 | [Vercel: Pricing](https://vercel.com/pricing) | Precio de Pro |
| p1 | [Vercel Community: paquetes internos en monorepo](https://community.vercel.com/t/next-js-in-a-monorepo-resolving-internal-packages/579) | Paquete interno no resuelto en el build |
| p2 | [vercel/vercel Discussions #5289](https://github.com/vercel/vercel/discussions/5289) | Paquete hermano no encontrado |
| p3 | [Vercel Community: Turborepo con carpeta api](https://community.vercel.com/t/deploy-turborepo-project-with-api-folder-on-vercel/4609) | `Cannot find module` en runtime |
| p5 | [Vercel Community: Ignored Build Step](https://community.vercel.com/t/ignored-build-step-only-build-if-there-are-changes-in-a-folder-not-working/1787) | Dos proyectos que se reconstruyen |
| p6 | [Vercel Community: Hono con ERR_MODULE_NOT_FOUND](https://community.vercel.com/t/hono-api-on-vercel-crashes-with-err-module-not-found-when-importing-server-files/35901) | Extensiones en imports ESM |
| data | [npm registry](https://registry.npmjs.org/) y [Node.js releases](https://nodejs.org/en/about/previous-releases) | Versiones y dependencias pares |

El resto de las fuentes está en cada nota de investigador.

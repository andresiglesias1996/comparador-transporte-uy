---
titulo: "Desplegar monorepo en Vercel: datos"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-29
responsable: agente investigador
relacionados:
  - "[[2026-11-29-vercel-monorepo-synthesis]]"
---

# Desplegar monorepo en Vercel: datos

El plan Hobby da 1.000.000 de invocaciones, 4 CPU-horas activas, 360 GB-hora de memoria provisionada, 100 GB de transferencia rápida y 100 despliegues por día, con funciones de hasta 300 s y 250 MB sin comprimir. El plan Pro cuesta 20 USD por miembro al mes, con un crédito de 20 USD y precios por uso desde 0,60 USD por millón de invocaciones. El arranque en frío de Fastify no se midió en esta investigación: la documentación oficial no publica cifras.

## Hallazgos

### Plan Hobby (funciones, despliegues y transferencia)

- Invocaciones de funciones incluidas: 1.000.000 por mes. [1]
- Active CPU incluida: 4 CPU-horas. Memoria provisionada incluida: 360 GB-hora. [1]
- Fast Data Transfer incluida: 100 GB por mes. Fast Origin Transfer: 10 GB. CDN Requests: 1.000.000. [1]
- Duración máxima de función: 300 s (5 min), igual al valor por defecto. [2][3]
- Memoria máxima por función: 2 GB, 1 vCPU. [3]
- Tamaño máximo del bundle de función (sin comprimir): 250 MB. Límite aplicado por AWS. Funciones grandes en beta hasta 5 GB. [3][4]
- Despliegues creados por día: 100. Despliegues concurrentes: 1. [2]
- Tiempo máximo de build: 45 min. Disco de build: 64 GB. Tamaño máximo de fuentes subidas por CLI: 100 MB. Máximo de archivos por CLI: 15.000. [2]
- Tamaño de la caché de build: 5 GB, retenida un mes. [2]
- Proyectos: 200. Dominios por proyecto: 50. Proyectos conectados por repositorio Git: 25. [2]
- Cuerpo de request y de response de función: 4,5 MB (la versión de 20 MiB es beta y requiere plan Pro). [3]
- Runtime logs: 1 hora en Hobby. [2]
- Variables de entorno: 1.000 por entorno; 64 KB en total por despliegue. [2]
- Descriptores de archivo de función: 1.024 compartidos entre ejecuciones concurrentes. [3]
- Ciclo de facturación: no hay ciclo; si se superan los límites, se espera 30 días. [2]

### Plan Pro (precios en USD)

- Precio base: 20 USD por miembro al mes (seat de desarrollador). Los seats de visualización son gratis. [5]
- Crédito incluido: 20 USD por mes, aplicable a todos los recursos. [5][6]
- Transferencia rápida incluida: 1 TB por mes; luego desde 0,15 USD por GB. [5]
- Invocaciones de funciones: 0,60 USD por millón de invocaciones. [5]
- Active CPU: desde 0,128 USD por hora. Memoria provisionada: desde 0,0106 USD por GB-hora. [5]
- Duración de función en Pro: 300 s por defecto, 800 s máximo; 1.800 s en beta con configuración explícita. Memoria: 2 GB por defecto, 4 GB máximo (2 vCPU). [3][4]
- Despliegues por día: 6.000. Dominios por proyecto: ilimitados. Runtime logs: 1 día. [2]
- Protección por contraseña en previews: 20 USD por mes por proyecto protegido. [2]
- Cada proyecto Hobby no tiene la protección por contraseña. [2]

### Fastify en Vercel

- Fastify se despliega como una sola Vercel Function con Fluid compute activo por defecto. Sin configuración adicional, con un punto de entrada con nombre `src/app`, `src/index` o `src/server` (o en la raíz), en extensiones js, ts, mjs, cjs, mts o cts. [6]
- Fluid compute reduce arranques en frío y escala según el tráfico. La documentación no publica cifras de arranque en frío. [6]
- Todas las limitaciones de funciones aplican, incluido el bundle de 250 MB. [6]
- El plan Hobby limita la duración a 300 s, así que una sola petición de ruteo que tarde más se corta. [2][3]

### Versiones actuales de paquetes (consultadas en el registro npm, noviembre de 2026)

| Paquete | Versión `latest` | Requisito de Node (`engines`) | Fuente |
| --- | --- | --- | --- |
| fastify | 5.12.8 | no consultado | [7] |
| @fastify/cors | 11.4.3 | sin campo `engines` | [8] |
| vite | 8.4.0 | no consultado | [9] |
| @vitejs/plugin-react | 6.3.0 (peer de vite `^8.0.0`) | no consultado | [10] |
| react | 19.3.1 | no consultado | [11] |
| typescript | 7.0.2 | no consultado | [12] |
| vitest | 5.1.2 | `^22.12.0 \|\| ^24.0.0 \|\| >=26.0.0` | [13] |
| @vitest/coverage-v8 | 5.1.2 | no consultado | [14] |
| @playwright/test | 1.65.1 | no consultado | [15] |
| eslint | 10.16.0 | `^20.19.0 \|\| ^22.13.0 \|\| >=24` | [16] |
| typescript-eslint | 8.74.0 | `^18.18.0 \|\| ^20.9.0 \|\| >=21.1.0` | [17] |
| eslint-plugin-react-hooks | 7.1.1 | no consultado | [18] |
| eslint-plugin-react-refresh | 0.5.8 | no consultado | [19] |
| eslint-config-prettier | 10.1.9 | no consultado | [20] |
| globals | 17.14.0 | no consultado | [21] |
| prettier | 3.10.1 | no consultado | [22] |

- Node LTS: las páginas oficiales de releases muestran v26 (Lithium), v24 (Krypton) y v22 (Jod) con estado LTS. La última versión de v24 es 24.22.3 y la de v22 es 22.23.5. [23][24]

### Arranque en frío (no medido)

- No se midió el arranque en frío de funciones Node con Fastify. Motivo: la regla de esta investigación prohíbe ejecutar código o comandos fuera de `search.ps1`. Queda pendiente para una medición con despliegue de prueba.
- Método sugerido para medirlo después: desplegar una función mínima de Fastify en Hobby, esperar 15 min sin tráfico y medir el tiempo hasta la primera respuesta con `curl -w "%{time_total}"`. Repetir 10 veces y reportar mediana y p90.

## Contradicciones o dudas

- Node: la página de releases muestra fechas en la columna "Last updated" (v24: 10 nov 2026; v22: 11 nov 2026). No dice si son fechas de fin de vida, de cambio de LTS ni de mantenimiento. No se usan como fin de soporte. Confirmar en el calendario oficial de Node (GitHub `nodejs/release`).
- Pro: la página de precios no muestra fecha de actualización. Los precios por uso (0,60 USD, 0,128 USD/h, 0,0106 USD/GB-h) son "desde" y pueden cambiar.
- Hobby: la documentación de límites tiene fecha 2026-09-16 y la de plan Hobby 2026-11-12. No hay contradicción entre ambas, pero se usan las cifras de la página más reciente.
- Hobby y uso comercial: la base (investigación 2026-11-25-web-stack) dice que Hobby es solo para uso personal o no comercial. La página de plan Hobby consultada en esta corrida no incluye esa cláusula; no se pudo verificar aquí.

## Limitaciones

- No se midió el arranque en frío ni la latencia real de Fastify en Vercel (ver arriba).
- No se consultaron los campos `engines` de fastify, vite, react, typescript, @vitest/coverage-v8, @playwright/test, eslint-plugin-react-hooks, eslint-plugin-react-refresh, eslint-config-prettier, globals, prettier ni @vitejs/plugin-react. Quedan como "no consultado".
- Las fechas de fin de LTS de Node 22 y 24 no están verificadas (sin verificar).
- No se revisó la página de duración máxima de build ni límites de bandwidth por región.
- Los precios de Pro no se verificaron contra la factura ni con una cuenta real.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Vercel: Hobby Plan](https://vercel.com/docs/plans/hobby) | Cuotas incluidas Hobby: invocaciones, CPU, memoria, transferencia, CDN | 2026-11-12 | 2026-11-29 |
| 2 | [Vercel: Limits](https://vercel.com/docs/limits) | Despliegues por día, build 45 min, caché 5 GB, logs, env vars, archivos, dominios | 2026-09-16 | 2026-11-29 |
| 3 | [Vercel: Functions Limits](https://vercel.com/docs/functions/limitations) | Duración Hobby/Pro, memoria, bundle 250 MB, body 4,5 MB, descriptores | 2026-08-24 | 2026-11-29 |
| 4 | [Vercel: Limits de duración](https://vercel.com/docs/functions/limitations#max-duration) (misma página) | Duración máxima Pro 800 s y beta 1.800 s | 2026-08-24 | 2026-11-29 |
| 5 | [Vercel: Pricing](https://vercel.com/pricing) | Precio Pro 20 USD por miembro, precios por uso desde | sin fecha | 2026-11-29 |
| 6 | [Vercel: Fastify on Vercel](https://vercel.com/docs/frameworks/backend/fastify) | Despliegue de Fastify como Vercel Function, entrypoints, fluid compute | 2026-11-14 | 2026-11-29 |
| 7 | [npm: fastify](https://registry.npmjs.org/fastify/latest) | Versión 5.12.8 | consulta 2026-11-29 | 2026-11-29 |
| 8 | [npm: @fastify/cors](https://registry.npmjs.org/@fastify/cors/latest) | Versión 11.4.3 | consulta 2026-11-29 | 2026-11-29 |
| 9 | [npm: vite](https://registry.npmjs.org/vite/latest) | Versión 8.4.0 | consulta 2026-11-29 | 2026-11-29 |
| 10 | [npm: @vitejs/plugin-react](https://registry.npmjs.org/@vitejs/plugin-react/latest) | Versión 6.3.0, peer vite ^8.0.0 | consulta 2026-11-29 | 2026-11-29 |
| 11 | [npm: react](https://registry.npmjs.org/react/latest) | Versión 19.3.1 | consulta 2026-11-29 | 2026-11-29 |
| 12 | [npm: typescript](https://registry.npmjs.org/typescript/latest) | Versión 7.0.2 | consulta 2026-11-29 | 2026-11-29 |
| 13 | [npm: vitest](https://registry.npmjs.org/vitest/latest) | Versión 5.1.2, engines Node | consulta 2026-11-29 | 2026-11-29 |
| 14 | [npm: @vitest/coverage-v8](https://registry.npmjs.org/@vitest/coverage-v8/latest) | Versión 5.1.2 | consulta 2026-11-29 | 2026-11-29 |
| 15 | [npm: @playwright/test](https://registry.npmjs.org/@playwright/test/latest) | Versión 1.65.1 | consulta 2026-11-29 | 2026-11-29 |
| 16 | [npm: eslint](https://registry.npmjs.org/eslint/latest) | Versión 10.16.0, engines Node | consulta 2026-11-29 | 2026-11-29 |
| 17 | [npm: typescript-eslint](https://registry.npmjs.org/typescript-eslint/latest) | Versión 8.74.0, engines Node | consulta 2026-11-29 | 2026-11-29 |
| 18 | [npm: eslint-plugin-react-hooks](https://registry.npmjs.org/eslint-plugin-react-hooks/latest) | Versión 7.1.1 | consulta 2026-11-29 | 2026-11-29 |
| 19 | [npm: eslint-plugin-react-refresh](https://registry.npmjs.org/eslint-plugin-react-refresh/latest) | Versión 0.5.8 | consulta 2026-11-29 | 2026-11-29 |
| 20 | [npm: eslint-config-prettier](https://registry.npmjs.org/eslint-config-prettier/latest) | Versión 10.1.9 | consulta 2026-11-29 | 2026-11-29 |
| 21 | [npm: globals](https://registry.npmjs.org/globals/latest) | Versión 17.14.0 | consulta 2026-11-29 | 2026-11-29 |
| 22 | [npm: prettier](https://registry.npmjs.org/prettier/latest) | Versión 3.10.1 | consulta 2026-11-29 | 2026-11-29 |
| 23 | [Node.js: Releases](https://nodejs.org/en/about/releases) | Líneas LTS v26, v24, v22 y últimas versiones | consulta 2026-11-29 | 2026-11-29 |
| 24 | [Node.js: Previous releases](https://nodejs.org/en/about/previous-releases) | Versiones 24.22.3 y 22.23.5 con estado LTS | consulta 2026-11-29 | 2026-11-29 |

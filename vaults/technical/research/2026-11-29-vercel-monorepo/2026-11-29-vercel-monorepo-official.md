---
titulo: "Vercel con monorepo y Fastify: ángulo oficial"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-29
responsable: agente investigador
relacionados:
  - "[[2026-11-29-vercel-monorepo-synthesis]]"
  - "[[0009-stack-react-fastify-vercel-neon]]"
---

# Vercel con monorepo y Fastify: ángulo oficial

Fastify se despliega en Vercel sin configuración: Vercel detecta el archivo de entrada (`app`, `index` o `server`, en la raíz del proyecto o en `src/`) y lo corre como una sola Vercel Function con Fluid compute, sin comando de build. En el plan Hobby el máximo de duración es 300 s, la memoria 2 GB y la función usa por defecto la región `iad1`. Para el monorepo, cada app es un proyecto con su Root Directory, y los paquetes compartidos requieren activar la opción "Include source files outside of the Root Directory in the Build Step" [1][2][3].

## Hallazgos

- Fastify tiene soporte "zero-config": no hay build command ni output directory; la app corre como una Vercel Function sobre Fluid compute [1][2]. Archivos de entrada reconocidos: `src/app`, `src/index`, `src/server` o `app`, `index`, `server` (`.js`, `.mjs`, `.cjs`, `.ts`, `.cts`, `.mts`) [1].
- Para desarrollo local se usa `vercel dev`, que requiere Vercel CLI 48.6.0 o superior. La guía indica Node.js 20 o superior como prerrequisito [1][2].
- Duración máxima de función en Hobby: 300 s por defecto y como máximo. En Pro: 300 s por defecto, 800 s máximo y 1800 s en beta [4][5].
- Memoria en Hobby: 2 GB / 1 vCPU por defecto y máximo. En Pro: 2 GB por defecto, hasta 4 GB / 2 vCPU [4][5].
- Tamaño del bundle de una función: 250 MB descomprimido en Node.js; Large Functions (beta, hasta 5 GB) requieren Fluid compute con Active CPU [4][5].
- Tamaño del cuerpo de petición: 4.5 MB por defecto; la respuesta también tiene 4.5 MB salvo que sea streaming [4].
- Arranque en frío: la guía dice que Fluid compute reduce los arranques en frío al atender requests concurrentes dentro de una misma instancia, pero no da números [2]. Cifras: sin verificar.
- Región: por defecto las funciones corren en una sola región, `iad1`; los equipos Pro y Enterprise pueden elegir varias regiones [4]. Si Hobby puede cambiar la región de la función no quedó verificado en la documentación de límites (sin verificar). Es relevante para la latencia desde Uruguay.
- Monorepo: "crear un proyecto por cada directorio" y elegir el Root Directory al importar [6]. Para acceder a archivos fuera del Root Directory (por ejemplo `packages/engine` y `packages/data`) hay que activar la opción "Include source files outside of the Root Directory in the Build Step". Los proyectos creados después del 27 de agosto de 2020 la tienen activada por defecto. La CLI debe ser 20.1.0 o superior [3].
- Saltear proyectos sin cambios: Vercel omite builds de proyectos no afectados si el repo usa workspaces de npm, yarn, pnpm o Bun, el repo está en GitHub, cada paquete tiene un `name` único y las dependencias internas están declaradas en su `package.json`. Esa opción no ocupa slots de build concurrentes [6].
- Si el proyecto no cumple esos requisitos, la alternativa es el Ignored Build Step. Los builds cancelados por ese mecanismo cuentan para el límite de deployments y de builds concurrentes [6]. El comando sale con 0 para saltear y con 1 o más para construir. Ejemplo oficial: `git diff HEAD^ HEAD --quiet -- <ruta>`; las rutas relativas (`../../packages/x`) funcionan para mirar carpetas fuera del Root Directory [7].
- Instalación filtrada: se puede poner `installCommand` en el `vercel.json` de cada app, por ejemplo `npm install --workspace=web` o `pnpm install --filter web...` [6].
- Proyectos relacionados: `relatedProjects` en `vercel.json` (máximo 3, mismo repo, sin deploys por CLI). Vercel publica `VERCEL_RELATED_PROJECTS` con las URL de preview y producción del otro proyecto, y el paquete `@vercel/related-projects` las lee [6]. Sirve para que el preview de la web encuentre el preview de la API.
- Variables de entorno: se configuran por entorno (Production, Preview, Development). Las de Preview pueden limitarse a una rama. Un cambio solo aplica a deployments nuevos. Hay tipos Config (legibles) y Secret (solo escritura), y el total por deployment es de 64 KB [8]. `vercel env pull` crea `.env.local` y `vercel dev` las descarga en memoria [8]. La documentación consultada da el ejemplo de `NEXT_PUBLIC_`; el prefijo de Vite (`VITE_`) no quedó verificado en fuentes oficiales abiertas (sin verificar).
- Caché de la CDN: la CDN cachea respuestas de Functions solo si traen `s-maxage` o `CDN-Cache-Control` / `Vercel-CDN-Cache-Control` [9]. Si se usa solo `Cache-Control` con `s-maxage`, Vercel quita `s-maxage` antes de enviar la respuesta al navegador [9]. La prioridad es `Vercel-CDN-Cache-Control` > `CDN-Cache-Control` > `Cache-Control` [9]. `Vercel-CDN-Cache-Control` no llega al navegador ni a otras CDN [9].
- Para un endpoint como `/rutas` que sirve lo mismo a todos, la documentación sugiere `max-age=0` para el navegador con `s-maxage` alto para la CDN [9]. Ejemplo de la documentación: `Cache-Control: max-age=10`, `CDN-Cache-Control: max-age=60`, `Vercel-CDN-Cache-Control: max-age=3600` [9].
- Límites de la caché: respuesta cacheable de hasta 10 MB, tiempo máximo de 1 año, y el tiempo es "best-effort" por región [9]. No se cachea si la petición tiene `Authorization`, si la respuesta tiene `set-cookie` o `private` / `no-store`, o si `Vary` nombra `Cookie` [9].
- CORS con `@fastify/cors` (plugin oficial de Fastify): se registra con `fastify.register(cors, {...})` [10]. La opción `origin` acepta booleano, string, array, RegExp o función asíncrona. Por defecto es `*`. Las RegExp deben anclarse con `^` y `$` e incluir el esquema, para evitar que `https://example.com.attacker.com` coincida [10]. El README advierte que las RegExp y las funciones pueden habilitar ataques de denegación de servicio [10]. La opción `credentials: true` agrega `Access-Control-Allow-Credentials` [10]. Compatibilidad: plugin `^11.x` con Fastify `^5.x` [10].
- Plan Hobby: la documentación de planes lista 300 s, 2 GB, 100 deployments por día, 1 build concurrente y 1 hora de runtime logs [4][5][11][12]. Los términos de uso dicen: "You shall only use the Services under a Hobby plan for your personal or non-commercial use" (sección 4, "Hobby Plan") [13]. Además, "Vercel does not support connecting a project on your Hobby team to Git repositories owned by Git organizations" [11]. Eso significa que el repo tendría que estar en una cuenta personal de GitHub, no en una organización, para usar Hobby.

## Contradicciones o dudas

- Límites de funciones: un resultado de búsqueda menciona una versión antigua de la documentación con 10 s por defecto y 60 s máximo para Hobby. Ese dato no se abrió. Las páginas actuales abiertas dicen 300 s en Hobby con Fluid compute, que es lo que aplica a proyectos nuevos [4][5].
- Entrada de Fastify: la guía muestra un ejemplo con `fastify.listen({ port: 3000 })` en el archivo de entrada y no dice si hay que exportar la app o un handler [2]. Cómo debe ser el archivo para el ruteo de `apps/api` queda como duda que debe resolver un prototipo.
- Hay una diferencia entre "Fastify se detecta automáticamente" (guía) y el requisito de nombre de archivo (documentación): los dos coinciden, pero la lista de nombres es estricta y conviene respetarla [1][2].
- Compartir paquetes: la FAQ dice que la opción de incluir archivos fuera del Root Directory existe. Una publicación de la comunidad muestra un problema de búsqueda de `package.json` cuando se activa; no se verificó si sigue vigente (sin verificar, y no es fuente oficial).

## Limitaciones

- No se abrió la página de Ignored Build Step de la documentación (`vercel.com/docs/deployments/ignored-build-step`), que dio 404. Se usaron la guía de ayuda y la página de monorepos [6][7].
- La página de documentación de Fastify no menciona versiones de Node.js ni de Fastify soportadas; el dato de Node 20 viene de la guía [2].
- Las cifras de arranque en frío no están publicadas: sin verificar.
- La documentación no dice si el Hobby puede elegir otra región distinta de `iad1` (sin verificar).
- No se verificó la clave de caché (qué parte de la URL y qué query params distinguen entradas de caché) en la página de purga.
- La página de límites de Vercel en Hobby se leyó con un extractor y algunos valores (usuarios y ejecuciones de build) vienen de una salida truncada; los valores de duración, memoria y deployments por día sí aparecen también en la página de planes [4][11].
- No se verificaron los planes de precio ni los costos de la función o de la CDN; quedan fuera del ángulo oficial de este informe.
- Los resultados de búsqueda sobre el changelog de Fastify (soporte zero-config) no se abrieron; la confirmación viene de la página de documentación [1].
- Términos de Hobby: la cita sale de la página de términos abierta con un extractor; conviene confirmarla en el texto completo antes de decidir el plan.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Fastify on Vercel](https://vercel.com/docs/frameworks/backend/fastify) | Zero-config, archivos de entrada, Fluid compute, CLI 48.6.0 | 2026-11 | 2026-11-29 |
| 2 | [How to ship a Fastify app on Vercel](https://vercel.com/kb/guide/ship-a-fastify-app-on-vercel) | Pasos, Node 20+, streaming, cold starts sin números, `CRON_SECRET` | 2026-11 | 2026-11-29 |
| 3 | [Monorepos FAQ](https://vercel.com/docs/monorepos/monorepo-faq) | Opción "Include source files outside of the Root Directory", CLI 20.1.0, Hobby 1 build concurrente | 2026-08 | 2026-11-29 |
| 4 | [Vercel Functions Limits](https://vercel.com/docs/functions/limitations) | Duración, memoria, bundle 250 MB, body 4.5 MB, región iad1 | 2026-08 | 2026-11-29 |
| 5 | [Vercel Hobby Plan](https://vercel.com/docs/plans/hobby) | Comparación Hobby y Pro: duración, deployments por día, logs, proyectos | 2026-11 | 2026-11-29 |
| 6 | [Using Monorepos](https://vercel.com/docs/monorepos) | Un proyecto por directorio, skipping, Ignored Build Step, installCommand, relatedProjects | 2026-08 | 2026-11-29 |
| 7 | [How do I use the Ignored Build Step field on Vercel](https://vercel.com/kb/guide/how-do-i-use-the-ignored-build-step-field-on-vercel) | Exit 0 / 1, `git diff HEAD^ HEAD --quiet -- <ruta>` | sin fecha | 2026-11-29 |
| 8 | [Environment variables](https://vercel.com/docs/environment-variables) | Entornos, Config y Secret, 64 KB, `vercel env pull` | 2026-09 | 2026-11-29 |
| 9 | [Vercel CDN Cache](https://vercel.com/docs/caching/cdn-cache) | CDN-Cache-Control, prioridad, s-maxage, criterios de cacheabilidad, límites | 2026-09 | 2026-11-29 |
| 10 | [fastify/fastify-cors (README)](https://github.com/fastify/fastify-cors) | Opciones `origin` y `credentials`, compatibilidad con Fastify 5 | sin fecha | 2026-11-29 |
| 11 | [Vercel Hobby Plan](https://vercel.com/docs/plans/hobby) (sección de límites) | Hobby no conecta repos de organizaciones de Git | 2026-11 | 2026-11-29 |
| 12 | [Vercel Limits](https://vercel.com/docs/limits) | Límites generales y de Functions del plan Hobby | 2026-09 | 2026-11-29 |
| 13 | [Vercel Terms](https://vercel.com/legal/terms) | Sección 4, "Hobby Plan": uso personal o no comercial | sin fecha | 2026-11-29 |

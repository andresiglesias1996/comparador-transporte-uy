---
titulo: "Stack técnico para una web estática de transporte: documentación oficial"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-25-web-stack-synthesis]]"
  - "[[0003-proposed-web-architecture]]"
---

# Stack técnico para una web estática de transporte: oficial

El dato que más pesa para el ADR 0003 es que los planes gratuitos de hosting y de datos alcanzan para el proyecto en fase inicial, pero con límites que hay que vigilar: GitHub Pages limita el sitio a 1 GB y prohíbe negocios en línea, Vercel Hobby es solo para uso personal o no comercial, y Cloudflare Pages Free permite 500 builds por mes [1][2][3][4][5]. Las librerías de mapa y los frameworks son de licencia permisiva (MIT o BSD) [9][10][11][12][13]. El ruteo de OpenRouteService es el punto más inestable: el host `api.openrouteservice.org` está deprecado y sus claves reciben el 10% de la cuota [8].

## Hallazgos

### Hosting

- **Cloudflare Pages, plan Free:** 500 builds por mes, 1 build concurrente por cuenta, timeout de build de 20 minutos, 25 MiB por archivo, 20.000 archivos por sitio y 100 dominios personalizados por proyecto. La página figura con fecha de modificación 2026-11-19. [1]
- **Vercel Hobby (precios en USD):** incluye 100 GB de Fast Data Transfer por mes, 10 GB de Fast Origin Transfer, 1.000.000 de invocaciones de funciones, 4 CPU-horas activas y 360 GB-hora de memoria provisionada; 100 despliegues por día, 50 dominios por proyecto y 200 proyectos. Página actualizada el 2026-11-12. [2]
- **Vercel Hobby, uso comercial:** los términos de servicio dicen que el plan Hobby es "solo para uso personal o no comercial" (sección 4). [3] La guía de fair use de Vercel no contiene esa frase; solo describe cuotas típicas y dice que abusar de los límites es una violación. [4] Un sitio que cobre o sea de una empresa no encaja en Hobby según los términos. [3]
- **GitHub Pages:** sitio publicado de hasta 1 GB; repositorio fuente de 1 GB recomendado; ancho de banda flexible de 100 GB por mes; límite flexible de 10 builds por hora (no aplica con un flujo de GitHub Actions propio); timeout de deployment de 10 minutos. La documentación dice que no está pensado para "negocios en línea, comercio electrónico ni SaaS" y que, si se superan las cuotas, GitHub puede dejar de servir el sitio. [5]
- **Netlify, plan Free (precios en USD):** $0, con un límite de 300 créditos. Consumos del plan general: 15 créditos por deploy de producción, 20 créditos por GB de ancho de banda, 2 créditos por cada 10.000 solicitudes web y 10 créditos por GB-hora de cómputo. La página no dice si los créditos se renuevan cada mes ni indica límites de sitios o funciones del plan Free. [6]

### Datos y base

- **Supabase, plan Free (precios en USD):** $0; base de datos de 500 MB por proyecto; 1 GB de almacenamiento de archivos; 50.000 usuarios activos mensuales; 5 GB de egress y 5 GB de egress en caché; 500.000 invocaciones de Edge Functions. Los proyectos gratuitos se pausan tras 1 semana de inactividad; hasta 2 proyectos activos. [7]
- **Google Sheets API (cuotas):** lectura y escritura de 300 solicitudes por minuto por proyecto, y de 60 por minuto por usuario y proyecto. No hay límite diario mientras se respeten las cuotas por minuto. Si se superan, responde HTTP 429. La página no tiene fecha. [8]

### Ruteo

- **OpenRouteService: host deprecado.** Un anuncio del foro oficial de OpenRouteService (publicado 2026-08-27) dice que `api.openrouteservice.org` está "officially deprecated" y que las claves de ese host reciben el 10% de la cuota del plan. El nuevo host es `api.heigit.org`, con la cuota completa. [9]
- **OpenRouteService: cuota gratuita, dato viejo.** El único número de cuota diaria que se pudo abrir es de un post de 2019: "más de 8.000 solicitudes por día" más 20.000 de tiles. Es un dato antiguo y no sirve como cifra vigente. [10]

### Librerías y frameworks (licencias)

- **MapLibre GL JS:** el archivo LICENSE tiene copyright "MapLibre contributors, 2023" y su texto es de tipo BSD de tres cláusulas, pero no nombra la licencia en la primera línea. El archivo también incluye código de Mapbox GL JS v1.13 y anteriores, bajo BSD-3-Clause. [11]
- **Leaflet:** licencia BSD-2-Clause, "Copyright (c) 2010-2026, Volodymyr Agafonkin". [12] La página oficial anuncia la versión 2.0 beta 5 (2026-11-19) y no dice cuál es la versión estable actual. [13]
- **Astro:** licencia MIT, "Copyright (c) 2021 Fred K. Schott"; el repositorio incluye avisos de código de SvelteKit y Vite. [14]
- **SvelteKit:** licencia MIT (el archivo LICENSE del repo de `sveltejs/kit`). [15]
- **Next.js:** licencia MIT, "Copyright (c) 2025 Vercel, Inc.". [16]

## Contradicciones o dudas

- **Uso comercial en Vercel Hobby:** los términos de servicio dicen que Hobby es "personal o no comercial" [3]; la guía de fair use no lo dice [4]. Se toma la cláusula de los términos, que es la que tiene valor contractual. Un resultado de búsqueda decía que "todo uso comercial requiere Pro", pero esa frase no aparece en las páginas abiertas; no se usa como dato verificado.
- **Netlify, créditos Pro:** un resultado de búsqueda mencionaba 5.000, 3.000 y 20.000 créditos mensuales para el plan Pro según la fuente. La página de precios abierta no muestra el dato del plan Pro, así que no se usa.
- **OpenRouteService, fecha de cierre del host viejo:** el anuncio de 2026-08-27 da dos fechas de cierre distintas: el 28 de septiembre de 2026 y el 2 al 6 de noviembre de 2026. Ambas ya pasaron (hoy es 2026-11-25). No se sabe si `api.openrouteservice.org` sigue respondiendo.
- **GitHub Pages, 1 GB:** la página oficial da 1 GB para el sitio publicado y 1 GB recomendado para el repositorio fuente [5]. Un resultado de búsqueda de una copia antigua de la documentación decía lo mismo; no hay otra cifra que contradiga esta.

## Limitaciones

- **Planes de OpenRouteService:** la página oficial de planes (openrouteservice.org/plans, redirige a account.heigit.org/info/plans) no devolvió cuotas al abrirla; solo mostró el título. Las cuotas diarias y por minuto actuales no están verificadas. La fuente del 10% sí se abrió. [9]
- **Licencia de datos de OpenStreetMap usados por OpenRouteService:** la página del servicio no trae las condiciones; no está verificada la licencia ODbL de los datos de ruteo ni sus obligaciones de atribución.
- **Cloudflare Pages Functions (proxy de claves):** la página de límites dice que las solicitudes a Pages Functions cuentan para la cuota de los planes de Workers, pero no da la cifra del plan Free. Queda sin verificar. Se necesita revisar la documentación de Workers.
- **Headless CMS (Sanity, Contentful, Strapi, etc.):** no se investigó en este ángulo. No hay datos oficiales de planes gratuitos de CMS.
- **Frameworks (límites):** Astro, SvelteKit y Next.js son de código abierto; se verificó la licencia, pero no se miraron sus requisitos de build ni los límites de hosting por framework.
- **Moneda:** los precios de Vercel, Netlify y Supabase están en USD en la fuente. No hay precios en UYU verificados. No se convirtió ningún monto.
- **Fechas:** la página de Netlify, la de GitHub Pages, la de Supabase y la de Google Sheets no tienen fecha de actualización visible; el dato se toma como vigente a la fecha de consulta (2026-11-25).
- **Cuotas en la búsqueda:** los números de cuotas que vinieron de búsquedas (ORS 2019, Netlify Pro) no se usaron como dato vigente.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Cloudflare Pages: Limits](https://developers.cloudflare.com/pages/platform/limits) | Plan Free: 500 builds/mes, 1 concurrente, 20 min, 25 MiB por archivo, 20.000 archivos, 100 dominios | 2026-11-19 | 2026-11-25 |
| 2 | [Vercel: Hobby Plan](https://vercel.com/docs/plans/hobby) | Límites Hobby: 100 GB transferencia, 1M invocaciones, 100 despliegues/día, 50 dominios | 2026-11-12 | 2026-11-25 |
| 3 | [Vercel: Terms of Service](https://vercel.com/legal/terms) | Sección 4: Hobby solo para uso personal o no comercial | Sin fecha visible | 2026-11-25 |
| 4 | [Vercel: Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines) | Cuotas típicas; abusar de límites es violación; no menciona uso comercial | 2026-11-12 | 2026-11-25 |
| 5 | [GitHub Docs: GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | 1 GB por sitio, 100 GB/mes soft, 10 builds/hora soft, 10 min deploy, uso no comercial | Sin fecha visible | 2026-11-25 |
| 6 | [Netlify: Pricing](https://netlify.com/pricing) | Plan Free $0, 300 créditos; costos en créditos por deploy, ancho de banda y solicitudes | Sin fecha visible | 2026-11-25 |
| 7 | [Supabase: Pricing](https://supabase.com/pricing) | Plan Free: 500 MB BD, 1 GB storage, 50.000 MAU, 5 GB egress, 500.000 invocaciones, pausa a la semana | Sin fecha visible | 2026-11-25 |
| 8 | [Google for Developers: Sheets API usage limits](https://developers.google.com/workspace/sheets/api/limits) | 300 req/min por proyecto; 60 req/min por usuario y proyecto; sin límite diario; 429 | Sin fecha visible | 2026-11-25 |
| 9 | [OpenRouteService forum: Reducing the quota of deprecated API](https://ask.openrouteservice.org/t/reducing-the-quota-of-deprecated-api-api-openrouteservice-org/8013) | Host `api.openrouteservice.org` deprecado; 10% de cuota; nuevo host `api.heigit.org` | 2026-08-27 | 2026-11-25 |
| 10 | [OpenRouteService forum: Updated API quotas](https://ask.openrouteservice.org/t/updated-api-quotas/500) | Cuota gratuita de 2019: más de 8.000 solicitudes/día y 20.000 tiles (dato viejo) | 2019-05-06 | 2026-11-25 |
| 11 | [GitHub: maplibre-gl-js LICENSE.txt](https://github.com/maplibre/maplibre-gl-js/blob/main/LICENSE.txt) | Copyright MapLibre contributors 2023; texto BSD-3 (no nombrado) | Sin fecha visible | 2026-11-25 |
| 12 | [GitHub: Leaflet LICENSE](https://github.com/Leaflet/Leaflet/blob/main/LICENSE) | BSD-2-Clause; copyright 2010-2026 Volodymyr Agafonkin | 2026 (año del copyright) | 2026-11-25 |
| 13 | [Leaflet: sitio oficial](https://leafletjs.com/) | Versión 2.0 beta 5 publicada; sin versión estable indicada | 2026-11-19 | 2026-11-25 |
| 14 | [GitHub: withastro/astro LICENSE](https://github.com/withastro/astro/blob/main/LICENSE) | MIT; copyright 2021 Fred K. Schott | Sin fecha visible | 2026-11-25 |
| 15 | [GitHub: sveltejs/kit LICENSE](https://github.com/sveltejs/kit/blob/main/LICENSE) | MIT | Sin fecha visible | 2026-11-25 |
| 16 | [GitHub: vercel/next.js license.md](https://github.com/vercel/next.js/blob/canary/license.md) | MIT; copyright 2025 Vercel, Inc. | Sin fecha visible | 2026-11-25 |

Nota: las fuentes 1 a 8 son oficiales de cada proveedor. La fuente 9 es el foro oficial del proyecto OpenRouteService. La fuente 10 es antigua y se usa solo como contraste.


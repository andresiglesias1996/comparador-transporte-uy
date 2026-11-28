---
titulo: "Stack web: síntesis"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[2026-11-25-web-stack-official]]"
  - "[[2026-11-25-web-stack-data]]"
  - "[[2026-11-25-web-stack-practice]]"
  - "[[architecture]]"
  - "[[0003-proposed-web-architecture]]"
---

# Stack web: síntesis

La arquitectura propuesta se puede hacer **gratis al inicio**: **Astro** (el framework con más satisfacción, 94%), **Leaflet** para el mapa
(41,7 kB, siete veces más liviano que MapLibre), datos en **YAML/CSV en el repo** y **Cloudflare Pages** como hosting
(sitios estáticos gratis sin límite de tráfico). Hay que cuidar dos cosas: proteger la clave de ruteo con una
función serverless y migrar OpenRouteService al nuevo dominio `api.heigit.org`.

Notas de los investigadores: [[2026-11-25-web-stack-official]] · [[2026-11-25-web-stack-data]] · [[2026-11-25-web-stack-practice]]

## Opciones por pieza

| Pieza | Recomendación | Alternativa | Por qué | Fuente |
| --- | --- | --- | --- | --- |
| Framework | Astro | SvelteKit (88% de satisfacción) | 94% de satisfacción; Next.js 55% | State of JS 2025 [1] |
| Mapa | Leaflet (41,7 kB gzip, BSD-2) | MapLibre GL (293 kB) si hacen falta mapas vectoriales | Peso y simplicidad | [2] [3] |
| Gráficos | Chart.js (69 kB) | ECharts (359 kB) | Peso | [4] [5] |
| Datos | YAML/CSV en el repo + script que genera JSON | Google Sheets (300 lecturas/min) o Supabase (500 MB gratis, se pausa tras 1 semana sin uso) | Versionado, PRs y agentes | [6] [7] [8] |
| Hosting | Cloudflare Pages | Vercel Hobby (100 GB; solo uso personal o no comercial) | Estáticos gratis sin límite | [9] [10] [11] |
| Claves de API | Función serverless (Cloudflare Pages Functions) | Generar datos en GitHub Actions con la clave en secrets | Una clave en el navegador queda expuesta | [12] [13] |

## Avisos

- **Vercel Hobby** es solo para uso personal o no comercial según sus términos [11].
- **GitHub Pages** no permite negocios en línea ni SaaS en sus límites de uso [14].
- **OpenRouteService:** `api.openrouteservice.org` está deprecado y sus claves reciben el 10% de la cuota; el dominio nuevo es `api.heigit.org` (agosto de 2026) [15].
- **Leaflet en Astro:** importar el mapa solo del lado del cliente (`client:only` o importación dinámica), porque falla si se evalúa `window` en el servidor [16].

## Referencias de proyectos parecidos

Un comparador de eléctricos open source (de otro país) guarda los datos en YAML/CSV y regenera un JSON con un script [17].
Varios sitios mantenidos por agentes trabajan con PRs en rama y revisión humana antes del merge [18].

## Contradicciones

- La cuota diaria de OpenRouteService: 2.000 rutas por día (síntesis de ruteo) frente a 8.000 solicitudes por día en un anuncio de 2019; el plan vigente no se pudo verificar.

## Lo que falta

Benchmark independiente de rendimiento de Leaflet vs MapLibre; límites de Cloudflare Pages Functions; si los créditos de Netlify se renuevan por mes.

## Propuestas para la base (aplicadas el 2026-11-25)

1. Actualizar [[0003-proposed-web-architecture]] a "aceptada" con: Astro + Leaflet + Chart.js + datos YAML/CSV + Cloudflare Pages + función serverless para la clave de ruteo.
2. En [[architecture]], cambiar el host de OpenRouteService a `api.heigit.org`.
3. Crear los primeros issues: esqueleto de Astro, esquema de datos con validación en CI, y prueba de una ruta con OpenRouteService.

## Fuentes

| # | Fuente | Qué respalda |
| --- | --- | --- |
| 1 | [State of JS 2025: meta-frameworks](https://2025.stateofjs.com/en-US/libraries/meta-frameworks/) | Satisfacción por framework |
| 2 | [Bundlephobia: leaflet](https://bundlephobia.com/package/leaflet) | Peso de Leaflet |
| 3 | [Bundlephobia: maplibre-gl](https://bundlephobia.com/package/maplibre-gl) | Peso de MapLibre |
| 4 | [Bundlephobia: chart.js](https://bundlephobia.com/package/chart.js) | Peso de Chart.js |
| 5 | [Bundlephobia: echarts](https://bundlephobia.com/package/echarts) | Peso de ECharts |
| 6 | [Google: límites de Sheets API](https://developers.google.com/sheets/api/limits) | Sheets como CMS |
| 7 | [Supabase: precios](https://supabase.com/pricing) | Plan gratuito |
| 8 | [OpenNews: CMS ultralivianos](https://source.opennews.org/articles/ultralight-cmses/) | Opciones de carga de datos |
| 9 | [Cloudflare Pages: límites](https://developers.cloudflare.com/pages/platform/limits/) | Límites del plan gratuito |
| 10 | [Vercel: plan Hobby](https://vercel.com/docs/plans/hobby) | 100 GB de transferencia |
| 11 | [Vercel: términos de servicio](https://vercel.com/legal/terms) | Uso no comercial |
| 12 | [Cloudflare Pages Functions: precios](https://developers.cloudflare.com/pages/functions/pricing/) | Función para la clave |
| 13 | [Aaron Saray: GitHub Actions y Pages para datos programados](https://www.aaronsaray.com/2021/github-actions-pages-scheduled-data-updates) | Clave en secrets |
| 14 | [GitHub Docs: límites de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | Sin negocios en línea |
| 15 | [Foro de OpenRouteService: cuota del dominio deprecado](https://ask.openrouteservice.org/t/reducing-the-quota-of-deprecated-api-api-openrouteservice-org/8013) | Nuevo dominio |
| 16 | [Rodney Lab: mapa con Leaflet en Astro](https://dev.to/askrodney/astro-js-location-map-using-leaflet-svelte-4g7g) | Leaflet del lado del cliente |
| 17 | [GitHub: ev_comparator](https://github.com/sarthakpati/ev_comparator) | Datos en YAML/CSV |
| 18 | [Rob Helmer: cómo mantengo sitios en 2026](https://www.rhelmer.org/blog/how-i-am-running-sites-in-2026/) | Sitios mantenidos por agentes |

El resto de las fuentes está en cada nota de investigador.

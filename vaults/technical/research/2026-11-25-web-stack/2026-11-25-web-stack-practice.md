---
titulo: "Construir una web de comparación con mapa, gráficos y datos actualizados: práctica (proyectos, problemas y mantenimiento)"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-25-web-stack-synthesis]]"
---

# Construir una web de comparación con mapa, gráficos y datos actualizados: práctica

No encontramos un comparador de transporte uruguayo de código abierto para tomar como referencia. Los proyectos que abrimos son comparadores de autos eléctricos (no de Uruguay) y son referencias externas. Lo más útil para la arquitectura propuesta: en un proyecto de datos en YAML/CSV, la reproducibilidad depende de un paso de limpieza y build explícito [3], y un flujo de actualización automática con agente o cron suele terminar en un PR revisado por una persona, no en commits directos [6][7]. Las claves de API no pueden vivir en el navegador en un sitio estático; en los ejemplos verificados quedan en secrets de GitHub Actions y el resultado se guarda en un JSON público [8][9].

## Hallazgos

- **Comparador de EV con datos en base remota, sin mapa ni calculadora.** CompareEV usa Next.js, Tailwind, MongoDB Atlas y GraphQL; los datos viven en la base, no en el repo. Las actualizaciones de vehículos se piden con un issue con plantilla `data-update`. El README no menciona mapas, gráficos ni calculadora de costo. 47 commits, 0 estrellas, licencia GPL-3.0; fecha del último commit no visible. [2]
- **Comparador de EV con datos versionados en archivos.** EV Comparator (TypeScript, Vite, Tailwind, Vitest) usa Markdown y YAML (`data/aliases.yml`) para las entradas, CSV (`data/enrichment.csv`) para carrocería y segmento, y genera `public/data/dataset.json`. El Excel de origen pasa por `python data/clean.py` y después `pnpm etl`. Tiene gráficos (mapa de calor, dispersión tipo Pareto y radar en modo comparación), pero no mapa ni calculadora de costo. Lo que sí declara: los precios de referencia son "approximate MSRPs pre-incentive" y la capa de mercado es "community-maintained". [3]
- **Datos en YAML/CSV: el paso de limpieza es parte del proyecto.** En EV Comparator la actualización no es un clic: hay un script de limpieza en Python y un comando ETL antes de regenerar el JSON. Eso exige documentar el orden de pasos o automatizarlo, y no hay evidencia en la fuente de que el flujo esté automatizado (existe una carpeta `.github/workflows` cuyo contenido no vimos). [3]
- **Leaflet en Astro: el error típico es `window` durante el build.** Importar Leaflet hace que Vite evalúe `window`, y en el render del servidor no existe. El autor de la guía usa importación dinámica del lado del cliente [1]. Su guía de 2022 usa `client:load` y sugiere `client:visible` si el mapa está lejos del inicio de la página. [1]
- **Leaflet en Astro: el marcador desaparece después del build.** Con `pnpm build` y `pnpm preview` el marcador PNG no aparecía (solo el contorno). La causa es que Vite no empaquetaba la imagen del marcador; la solución fue importar los PNG del paquete Leaflet y pasarlos a un icono personalizado. Es un problema verificado con Svelte dentro de Astro; no sabemos si pasa igual con otras versiones. [1]
- **Google Sheets como fuente: publicarla como CSV es el camino habitual.** El flujo es "Publish to web" con formato CSV y la URL queda expuesta. El autor advierte: "Anything you write into this sheet will be accessible from the web." Guarda la URL en una variable de entorno para exponerla un poco menos. No describe validación de datos ni límites de uso. Publicado el 2023-04-13. [4]
- **Google Sheets: los datos quedan en manos de un tercero.** Una guía de 2013 sobre herramientas con planillas (Tabletop, Tarbell, Sheetsee) advierte que "Your data is in the hands of Google", y señala la edición colaborativa y la rapidez de actualización como ventajas. No habla de control de versiones ni de validación. Es una fuente vieja, de un contexto periodístico de EE. UU. [5]
- **Git con archivos de datos: versionado y revisión nativa.** La misma guía de 2013 dice que Git da control de versiones y GitHub Pages publica sin servidor; el costo es que quien edita tiene que saber YAML/Markdown y hacer push de código. Esto encaja con el flujo PR que propone la arquitectura, con la salvedad de que es un dato de 2013. [5]
- **Claves de API: en un sitio estático no hay dónde esconderlas en el navegador.** Un proyecto que llamaba a la API de GitHub desde el navegador de cada visitante podía agotar el límite de consultas no autenticadas. La solución fue un script programado que guarda un JSON y un workflow de Actions que lo commitea solo si cambió. El artículo no dice cómo maneja el token ni da cifras del límite. [8]
- **Patrón de clave en secrets y dato público.** En un ejemplo de 2021, un workflow programado (cron diario) descarga la API con una acción de HTTP, guarda `data.json` y lo commitea. El artículo dice que los secrets de Actions se guardan "securely", pero el ejemplo usa un endpoint público sin clave. Por eso el JSON resultante es público y el script no debe volcar el header de autenticación en el archivo (esto último es inferencia nuestra). [9]
- **Agente de IA como mantenedor de datos: PR revisado, no commit directo.** Un sitio con contenido curado se actualiza con un agente de Copilot en un workflow semanal (cron y disparo manual). El agente trabaja en una rama y abre un PR; el autor dice que la revisión le lleva unos 30 segundos y que el PR puede mergearse solo si pasa los checks. Su conclusión: "vague agent instructions produce vague results", por eso usa instrucciones de más de 200 líneas. Publicado en 2026 (el PR de ejemplo es del 2026-04-21). [6]
- **Agente de IA: reglas de compuerta antes de auto-commit.** Otro sitio mantenido con agentes en 2026 asigna a los agentes implementación y revisión de PRs, pero exige una etiqueta o comando explícito del mantenedor para que un push de solo especificación implemente cambios, "to keep unwanted autonomous edits out of active branches". Recomienda empezar con revisiones solo en comentarios y definir una tabla de calidad por repositorio. No describe fallas concretas en producción; el texto es mayormente visión. [7]

## Contradicciones o dudas

- **Actualización por cron o por PR con auto-merge.** Dos fuentes de 2026 proponen PRs del agente; una de ellas admite auto-merge si pasan los checks [6]. La otra exige una etiqueta humana antes de implementar [7]. La diferencia es de política; ninguna mide errores reales.
- **Licencias del proyecto EV Comparator.** El README dice que el código es MIT y los datos son de su autor original; la barra lateral de GitHub muestra Apache-2.0 [3]. No resolvemos cuál aplica; para el proyecto no se puede reutilizar código sin revisar el archivo de licencia.
- **Frecuencia de actualización de Sheets.** No encontramos cuántas veces se reconstruye el sitio en el ejemplo de Sheets; el autor lee los valores al arrancar la app, pero es una inferencia nuestra [4].

## Limitaciones

- **Sin comparador de transporte uruguayo en código abierto.** La búsqueda sobre proyectos uruguayos devolvió solo portales de datos abiertos del Estado (catálogo nacional con más de 2.600 conjuntos publicados, según una nota oficial de gub.uy). No los abrimos, así que no los citamos como fuente de este ángulo. Los proyectos de EV son de otros países y no sirven como datos de referencia para Uruguay.
- **Leaflet con Next.js no verificado.** Encontramos guías que recomiendan `next/dynamic` con `ssr: false` y `useEffect`, pero el Medium que las explicaba dio 403 y no pudimos abrirlo. No lo afirmamos como hallazgo.
- **Astro con `client:only` y Leaflet.** La documentación de la directiva es del ángulo A (oficial) y no se cubrió aquí; el único caso práctico abierto usa `client:load` (guía de 2022, versión de Astro de esa fecha).
- **Google Sheets y validación.** No encontramos una fuente práctica sobre validación de datos ni sobre PR para contenido editado en Sheets. La única fuente de Sheets con publicación CSV es de 2023 y no habla de límites.
- **Cifras de rendimiento o costo de hosting.** Fuera de este ángulo (benchmarks), no verificadas aquí.
- **Fechas de los repositorios.** La última fecha de commit de CompareEV y EV Comparator no se muestra en la página; no sabemos si siguen activos.
- **Ejemplos de agentes.** Son textos de autores que describen su propio flujo; no hay métricas independientes de cuántos PRs del agente se aceptan sin cambios.
- **Fuentes no abiertas.** Un resultado de búsqueda sobre "Next.js window is not defined" y otro sobre listados de EV (EV Explorer, evguide, Open EV Charts) aparecieron pero no los abrimos; no los usamos como hallazgos.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [dev.to: Astro JS Location Map using Leaflet & Svelte (Rodney Lab)](https://dev.to/askrodney/astro-js-location-map-using-leaflet-svelte-4g7g) | Leaflet y `window` en SSR; `client:load` vs `client:visible`; marcador PNG roto tras el build | 2022-08-17 | 2026-11-25 |
| 2 | [GitHub: tomgiddings/compare-EV](https://github.com/tomgiddings/compare-EV) | Stack Next.js + MongoDB Atlas; datos en la base; issue `data-update`; sin mapa ni calculadora; 47 commits; GPL-3.0 | Sin fecha visible | 2026-11-25 |
| 3 | [GitHub: sarthakpati/ev_comparator](https://github.com/sarthakpati/ev_comparator) | Markdown/YAML/CSV como entrada; ETL a `dataset.json`; gráficos; sin mapa ni calculadora; licencia inconsistente | Sin fecha visible (13 commits) | 2026-11-25 |
| 4 | [DEV (Codesphere): Using Google Sheets as a CMS](https://dev.to/codesphere/using-google-sheets-as-a-cms-45ac) | Publicar en la web como CSV; advertencia de acceso público | 2023-04-13 | 2026-11-25 |
| 5 | [OpenNews: Ultralight CMSes Head to Head](https://source.opennews.org/articles/ultralight-cmses/) | Datos en manos de Google; versionado con Git; Jekyll y Tabletop/Tarbell | 2013-07-29 | 2026-11-25 |
| 6 | [Rob Helmer: How I am running sites in 2026](https://www.rhelmer.org/blog/how-i-am-running-sites-in-2026/) | Agentes que abren PRs y revisan; el autor revisa como con un colega; gates antes de auto-commit | 2026-01-01 | 2026-11-25 |
| 7 | [DEV (htekdev): Auto-maintaining reference pages with GitHub Copilot CLI](https://dev.to/htekdev/auto-maintaining-reference-pages-with-github-copilot-cli-5c0b) | Cron semanal; PR en rama; revisión de ~30 s; auto-merge; instrucciones de 200+ líneas | 2026-04 (PR de ejemplo del 2026-04-21) | 2026-11-25 |
| 8 | [DEV (fredgitonga): Beating GitHub API limits on static hosting with caching](https://dev.to/fredgitonga/beating-github-api-limits-on-static-hosting-with-caching-4k4k) | Llamadas a la API desde el navegador agotan el límite; JSON cacheado por Actions; commit solo si cambia | 2025-09-24 | 2026-11-25 |
| 9 | [Aaron Saray: GitHub Actions and Pages for scheduled data updates](https://www.aaronsaray.com/2021/github-actions-pages-scheduled-data-updates) | Cron diario; secrets de Actions; `data.json` commiteado; Pages reconstruye en cada commit | 2021-10-02 | 2026-11-25 |

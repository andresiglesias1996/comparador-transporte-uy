---
titulo: "Stack web estática con mapa, gráficos y datos: datos y números"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-25-web-stack-synthesis]]"
  - "[[0003-proposed-web-architecture]]"
  - "[[architecture]]"
---

# Stack web estática con mapa, gráficos y datos: datos y números

Para el mapa, la librería más liviana verificada es Leaflet (41,7 kB gzip el paquete completo) frente a MapLibre GL JS (293,1 kB gzip el paquete completo), que trae soporte nativo de vector tiles. Para hospedar una web estática de ~10.000 visitas/mes, el costo de transferencia no pasa del plan gratuito en ninguno de los tres proveedores revisados (Cloudflare Pages, Vercel Hobby, Netlify), con la salvedad de que Netlify tiene el margen más ajustado según nuestro cálculo. En cuanto a los frameworks, no encontramos mediciones independientes con metodología publicada: las cifras de bundle disponibles son de blogs sin método y no las usamos como respuesta. Todas las cifras de costos están en USD, moneda de la fuente; no se convirtieron.

## Hallazgos

### Frameworks (bundle y rendimiento)

- No hallamos una comparación reproducible y con metodología publicada de bundle de Astro vs Next.js vs SvelteKit en 2025-2026. Los números que circulan son estimaciones de blogs: un blog ubica Next.js en "~100-200KB+" de JS, Astro en "~0KB por defecto" y SvelteKit en "~15-30KB", sin describir cómo midió [17]. Otro blog reporta Lighthouse 99-100 (Astro), 96-98 (SvelteKit) y 90-95 (Next.js SSG) para un "blog de 100 páginas", sin describir herramienta, red ni número de corridas [17]. Tratar como sin verificar. [17]
- Un blog dice que SvelteKit entrega un bundle "65% más chico" que Next.js en una página de producto de e-commerce, y 1.200 vs 850 solicitudes por segundo en un VPS de US$6; no publica la página, la herramienta de carga ni la duración de la prueba [18]. Sin verificar. [18]
- Versiones citadas en las fuentes de frameworks: Next.js 15/16, Astro 5, SvelteKit 2 con Svelte 5 (según los artículos; no las verificamos en documentación oficial en este ángulo). [17][18]

### Encuesta State of JavaScript 2025 (uso y satisfacción)

- Next.js: uso de 58,6% y satisfacción de 55% en la tabla de meta-frameworks de la encuesta; Astro: satisfacción de 94%; SvelteKit: satisfacción de 88%; Nuxt: 80%; Gatsby: 24%. La página indica que Next.js tuvo "the largest drop, going from 68% to 55%". [1]
- Un artículo de InfoQ confirma que Next.js fue usado por 59% de los encuestados (redondeo del mismo dato) y que la encuesta se hizo en noviembre de 2025 y se publicó en febrero de 2026. [2]
- La página oficial de meta-frameworks da, en texto, una brecha de satisfacción de Next.js frente a Astro de 39 puntos; no da los porcentajes de uso por framework en texto (están en gráficos). [3]
- El porcentaje de uso de Astro (27%) que aparece en notas de podcast no lo pudimos verificar en la encuesta. [sin verificar]

### Mapas: MapLibre vs Leaflet (tamaño)

- Leaflet 1.9.4: 145 kB minificado, 41,7 kB gzip (paquete completo, según Bundlephobia). [4]
- MapLibre GL JS 6.19.0: 1,1 MB minificado, 293,1 kB gzip (paquete completo). [5]
- Relación de tamaño del paquete completo: ~7 veces (293,1 / 41,7). Es una cifra de paquete, no del bundle final de la app; con tree-shaking o un build propio el tamaño final cambia. [4][5]
- Un blog citaba ~200-220 kB gzip para el núcleo de MapLibre; no lo abrimos ni lo usamos como dato. [sin verificar]

### Mapas: rendimiento con capas vectoriales

- Un estudio de 2026 (Seto et al.) compara CesiumJS y MapLibre GL JS para edificios 3D en Japón (VIRTUAL SHIZUOKA, PLATEAU): MapLibre con MVT logra FCP de 0,8 s y TBT de 0 ms en la visualización de edificios; MapLibre con deck.gl TBT de 3 ms en nubes de puntos grandes, frente a 21.357 ms de CesiumJS (la métrica de ese número no está nombrada en el resumen). [6]
- Ese estudio no compara Leaflet y no usa datos de Uruguay: es una referencia externa, no una respuesta para el proyecto. [6]
- Benchmark de Balla y Gede (ICC 2025, publicado el 12/12/2025): compara Leaflet, OpenLayers, Mapbox GL JS y MapLibre GL JS con capas vectoriales. La página del artículo abrió, pero solo muestra metadatos y el enlace al PDF, que no pudimos leer. [7]
- Un resumen secundario de la versión de revista (no abierto) dice que hasta 50.000 líneas y 10.000 polígonos, Leaflet y OpenLayers fueron los más rápidos, y que a partir de 50.000 el más rápido fue Mapbox GL JS, seguido de OpenLayers, MapLibre y Leaflet. [sin verificar; ver Limitaciones]

### Librerías de gráficos

- Chart.js 4.6.2: 202,7 kB minificado, 69 kB gzip (paquete completo). [8]
- ECharts 6.1.0: 1,1 MB minificado, 359,3 kB gzip (paquete completo; el tamaño final depende de los módulos importados, no verificado). [9]
- La encuesta State of JS 2025 no publica datos de librerías de gráficos en su listado de bibliotecas (solo tiene frameworks, meta-frameworks, testing, build tools y otros); no hay uso ni satisfacción de Chart.js, D3 o ECharts verificados. [1]

### Costos de hosting con ~10.000 visitas/mes

Supuesto nuestro, no medido: cada visita transfiere ~1 MB (HTML + JS + datos + tiles del mapa). Eso da ~10 GB/mes. Ajustá el número con una medición real del proyecto.

- **Cloudflare Pages:** "On both free and paid plans, requests to static assets are free and unlimited." [10] El plan gratuito tiene 500 builds/mes, 100 proyectos y 100 dominios personalizados por proyecto [11]. Si se usan Pages Functions (por ejemplo, un proxy de ruteo), sus pedidos cuentan contra la cuota de Workers, con 100.000 pedidos diarios en el plan gratuito, según la documentación [10]. Costo esperado: US$0 para la parte estática.
- **Vercel Hobby:** 100 GB de Fast Data Transfer incluidos por mes, 1.000.000 de invocaciones de funciones, 4 CPU-horas [12][13]. Con ~10 GB/mes, usa ~10% de la cuota. Vercel aclara que "Vercel bills Pro usage through included credit and on-demand rates" y que los límites de fair use son guías, no garantías. [13]
- **Netlify:** la página de precios dice "300 credit limit" y "20 credits per GB" de ancho de banda, equivalente a "$0.13 per GB" según la misma página [14]. Por cálculo nuestro (300 / 20), el plan gratuito cubre ~15 GB/mes. Con ~10 GB/mes el margen es ajustado: si cada visita pesa más de ~1,5 MB, se pasa al cobro por GB. Las fuentes secundarias daban cifras distintas (30 GB, 15 GB efectivos); la página oficial no lista la cuota en GB. [14]
- **Costo de excedente (referencia):** Netlify US$0,13 por GB según su página [14]. Vercel Pro usa tarifas por región (no verificadas en detalle). [13]

### Formas de cargar datos (costos y límites)

- **Archivos en el repo (YAML/CSV):** se compilan en el build; no hay límite de lectura en tiempo de visita, porque la web sirve archivos estáticos. Costo: US$0 adicional. (Razonamiento sobre la arquitectura propuesta en [[0003-proposed-web-architecture]].)
- **Google Sheets API:** cuota de lectura de 300 solicitudes por minuto por proyecto y 60 por minuto por usuario por proyecto; sin límite diario "provided that you stay within the per-minute quotas". [15] Si la web llama a Sheets desde el navegador de cada visita, el límite por minuto puede ser un problema en picos; con lectura en el build no aplica.
- **Supabase (plan gratuito):** 500 MB de base de datos por proyecto, 5 GB de egreso, 50.000 usuarios activos mensuales; "Free projects are paused after 1 week of inactivity." Plan Pro desde US$25/mes. [16]
- **CMS:** no encontramos cifras verificadas de costo y límites de CMS (por ejemplo, git-based o headless) en este ángulo. Sin verificar.

## Contradicciones o dudas

- **Tamaño de MapLibre:** un blog citaba ~200-220 kB gzip; Bundlephobia da 293,1 kB gzip para el paquete completo 6.19.0. La diferencia puede ser de versión y de qué se incluye; no la resolvimos. Usamos la cifra de Bundlephobia porque es la que pudimos abrir. [5]
- **Netlify:** las fuentes secundarias dan distintas cuotas gratuitas (15, 30 o 100 GB según la fuente). La página oficial solo da créditos, no GB. Usamos la conversión de créditos por cálculo, y marcamos la cifra como dudosa. [14]
- **Next.js uso:** 58,6% (tabla de la encuesta) frente a 59% (InfoQ); diferencia de redondeo. [1][2]
- **Mapas y rendimiento:** el estudio de Japón (MapLibre muy rápido) y el resumen del benchmark de Balla y Gede (MapLibre más lento en general) no son comparables: distintas librerías, datos y métricas. No podemos afirmar cuál es más rápido con datos verificados para nuestro caso. [6][7]

## Limitaciones

- **Sin mediciones independientes de frameworks:** no encontramos una comparación con método publicado de Astro, Next.js y SvelteKit. Las cifras de blogs (bundle, Lighthouse, RPS) no tienen método y no las usamos como respuesta. Se recomienda medir con un prototipo propio (página equivalente, gzip, misma versión).
- **Benchmark de mapas no abierto:** el PDF del ICC 2025 (Balla y Gede) se descargó, pero el visor no pudo leerlo (binario sin texto), y la versión de revista devolvió 403. Los números de rendimiento por cantidad de elementos no quedaron verificados. Falta leer el PDF completo.
- **Pesos de bundle de paquete completo:** Bundlephobia mide el paquete entero, no el bundle final de la app; el tamaño real de MapLibre o ECharts en la web depende de qué módulos se importen.
- **Costo de hosting basado en un supuesto:** 1 MB por visita no está medido. Sin ese dato, el cálculo de cuota es orientativo.
- **Vercel Hobby y uso comercial:** la documentación consultada no dice si el plan Hobby permite uso comercial; no lo afirmamos. Verificar antes de elegir Vercel para un proyecto con fines de negocio.
- **Precios:** Vercel y Netlify cambian sus planes con frecuencia (la página de Netlify no muestra fecha). Las cifras son las de las páginas abiertas el 2026-11-25.
- **Datos de Uruguay:** ninguna cifra de este informe es de Uruguay; son precios y límites de proveedores internacionales (en USD) y librerías. No hay tarifa local que aplique. Las referencias de MapLibre y de la encuesta son internacionales.
- **Chart libraries en la encuesta:** no hay datos de uso de librerías de gráficos en State of JS 2025 en las páginas abiertas.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [State of JavaScript 2025 - Libraries](https://2025.stateofjs.com/en-US/libraries/) | Uso 58,6% y satisfacción de Next.js (55%), Astro (94%), SvelteKit (88%), Nuxt (80%), Gatsby (24%) | 2025-11 | 2026-11-25 |
| 2 | [InfoQ - State of JS 2025](https://www.infoq.com/news/2026/03/state-of-js-survey-2025) | Next.js 59% de uso; encuesta noviembre 2025, publicada febrero 2026 | 2026-02 | 2026-11-25 |
| 3 | [State of JavaScript 2025 - Meta-frameworks](https://2025.stateofjs.com/en-US/libraries/meta-frameworks/) | Brecha de satisfacción Next.js vs Astro de 39% | 2025-11 | 2026-11-25 |
| 4 | [Bundlephobia - leaflet](https://bundlephobia.com/package/leaflet) | Leaflet 1.9.4: 145 kB minificado, 41,7 kB gzip | 2026-11 (fecha de consulta) | 2026-11-25 |
| 5 | [Bundlephobia - maplibre-gl](https://bundlephobia.com/package/maplibre-gl) | MapLibre GL 6.19.0: 1,1 MB, 293,1 kB gzip | 2026-11 (fecha de consulta) | 2026-11-25 |
| 6 | [Seto et al. - ISPRS Archives 2026](https://isprs-archives.copernicus.org/articles/XLVIII-4-W20-2025/83/2026/) | MapLibre MVT FCP 0,8 s, TBT 0 ms; CesiumJS 21.357 ms (Japón, 3D) | 2026-02 | 2026-11-25 |
| 7 | [Balla y Gede - ICA Abstracts 2025](https://ica-abs.copernicus.org/articles/10/14/2025/) | Existencia y metadatos del benchmark (publicado 2025-12-12); el PDF no se pudo leer | 2025-12-12 | 2026-11-25 |
| 8 | [Bundlephobia - chart.js](https://bundlephobia.com/package/chart.js) | Chart.js 4.6.2: 202,7 kB, 69 kB gzip | 2026-11 (fecha de consulta) | 2026-11-25 |
| 9 | [Bundlephobia - echarts](https://bundlephobia.com/package/echarts) | ECharts 6.1.0: 1,1 MB minificado, 359,3 kB gzip | 2026-11 (fecha de consulta) | 2026-11-25 |
| 10 | [Cloudflare Pages - Functions pricing](https://developers.cloudflare.com/pages/functions/pricing/) | Estáticos sin límite en plan gratuito y pago; pedidos de Functions cuentan en Workers (100.000 diarios) | 2026-11 (fecha de consulta) | 2026-11-25 |
| 11 | [Cloudflare Pages - Limits](https://developers.cloudflare.com/pages/platform/limits/) | 500 builds/mes, 100 proyectos, 100 dominios por proyecto (plan gratuito) | 2026-11 (fecha de consulta) | 2026-11-25 |
| 12 | [Vercel - Hobby Plan](https://vercel.com/docs/plans/hobby) | Hobby: 100 GB de Fast Data Transfer, 1.000.000 invocaciones, 4 CPU-horas | 2026-11-12 (última actualización de la página) | 2026-11-25 |
| 13 | [Vercel - Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines) | Tabla de uso típico Hobby (100 GB) y guía de fair use | 2026-11-12 | 2026-11-25 |
| 14 | [Netlify - Pricing](https://www.netlify.com/pricing/) | Plan gratuito de 300 créditos; 20 créditos por GB; US$0,13 por GB (según la página) | Sin fecha en la página | 2026-11-25 |
| 15 | [Google Sheets API - Usage limits](https://developers.google.com/sheets/api/limits) | 300 lecturas/min por proyecto; 60/min por usuario por proyecto; sin límite diario | Sin fecha en la página | 2026-11-25 |
| 16 | [Supabase - Pricing](https://supabase.com/pricing) | Plan gratuito: 500 MB, 5 GB de egreso, 50.000 MAU; pausa tras 1 semana sin actividad; Pro desde US$25/mes | Sin fecha en la página | 2026-11-25 |
| 17 | [PkgPulse - Next.js vs Astro vs SvelteKit 2026](https://www.pkgpulse.com/guides/nextjs-vs-astro-vs-sveltekit-2026) | Rangos de bundle (sin método; no verificado) | 2026-02 (citado por la fuente) | 2026-11-25 |
| 18 | [DEV - SvelteKit vs Next.js 16 benchmarks](https://dev.to/saqibshah/sveltekit-vs-nextjs-16-2026-performance-benchmarks-21pj) | Afirmaciones de 65% menos bundle y 1.200 vs 850 RPS (sin método; no verificado) | Sin fecha | 2026-11-25 |


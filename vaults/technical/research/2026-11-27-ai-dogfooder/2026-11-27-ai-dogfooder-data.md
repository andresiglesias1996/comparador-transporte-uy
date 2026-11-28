---
titulo: "AI dogfooder: datos"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-27-ai-dogfooder-synthesis]]"
---

# AI dogfooder: datos

El costo de tokens de una corrida de navegación se puede estimar con precios oficiales verificados, pero hay que asumir cuántos pasos y cuánto contexto tiene cada paso: no hay datos publicados para eso. Los estudios de efectividad de agentes en web muestran tasas de éxito bajas en benchmarks y una proporción alta de falsos positivos en exploración libre. Playwright CLI y MCP consumen casi el mismo contexto en la medición reciente más clara, y la página oficial del CLI no publica cifras propias.

## Hallazgos

- **Precio de Haiku 5.5 (vigente, verificado en la página oficial):** USD 0,10 por millón de tokens de entrada y USD 0,50 de salida para prompts de hasta 100.000 tokens; por encima de 100.000 tokens, USD 0,50 de entrada y USD 2,50 de salida. Cache hit: USD 0,01 (hasta 100k) y USD 0,05 (más de 100k). Batch: la mitad. [1]
- **Precio de Haiku 4.5 (misma página):** USD 1 de entrada, USD 5 de salida, cache hit USD 0,10, batch USD 0,50 y USD 2,50. [1]
- **Tokenizer:** los modelos desde Claude 4.7 usan un tokenizer que produce alrededor de 30 % más tokens para el mismo texto. Hay que sumarlo a cualquier estimación. [1]
- **Overhead de herramientas de navegador:** el toolset de browser use suma alrededor de 6.610 tokens de entrada por request en los modelos distintos de Sonnet 5 (dato oficial). Las capturas y los árboles de accesibilidad se cuentan además como tokens de entrada. [1]
- **Playwright MCP frente a CLI, medición reciente:** un blog (Checkly, 30 de julio de 2026) hizo una tarea de compra de prueba, tres corridas con cada uno: MCP terminó con 48.000 a 50.000 tokens de contexto y el CLI con 45.000 a 48.000. El autor concluye que son casi iguales. [2]
- **Playwright CLI, página oficial:** describe el producto como eficiente en tokens y lo rotula "Lower" frente a "Higher" en MCP, pero no publica ninguna cifra. [3]
- **Minutos de GitHub Actions para repos privados (página oficial de facturación):** el plan incluye un monto en USD de uso de cómputo, no una cantidad de minutos: Free USD 12 al mes; Pro USD 18; Team USD 18; Enterprise Cloud USD 300, que la página equipara con 50.000 minutos Linux a USD 0,006. Los minutos de Free, Pro y Team son una derivación nuestra (monto dividido por USD 0,006): unos 2.000, 3.000 y 3.000. La página aclara que Windows y macOS consumen más por minuto. [4]
- **Tarifa por minuto de runners (página oficial):** Linux 1 núcleo USD 0,002; Linux 2 núcleos x64 USD 0,006; Windows 2 núcleos USD 0,010; macOS 3-4 núcleos USD 0,062. [5]
- **Efectividad de agentes en benchmark (WebArena, ICLR 2024):** el mejor agente basado en GPT-4 logró una tasa de éxito de tareas de extremo a extremo de 14,41 %; los humanos, 78,24 %. Los autores atribuyen parte del fallo a la falta de exploración activa y de recuperación ante errores. [6]
- **Efectividad en exploración libre de webs (WebProber, arXiv 2509.05197, caso de estudio):** 120 sitios web académicos personales; el 85 % de los bugs reportados fueron falsos positivos, y la mayoría vino de la capa de automatización del navegador, no del sitio. Se verificaron 29 problemas de usabilidad. En un subconjunto de 80 sitios, los autores encontraron manualmente 32 bugs y el agente detectó 19 (59,4 %), cifra que los propios autores consideran posiblemente sobrestimada. El agente se ejecutó una sola vez por sitio y se perdieron bugs en niveles profundos de la jerarquía. [7]
- **Cálculo ilustrativo de costo de una corrida (no es un dato medido):** supuestos: 50 pasos, 30.000 tokens de entrada por paso (incluye las 6.610 del toolset y el tokenizer), 300 tokens de salida por paso. Sin caché, con Haiku 5.5 y prompts de menos de 100k: 1,5 millones de tokens de entrada = USD 0,15, más salida USD 0,0075, total USD 0,16. Con el factor de tokenizer de 1,3: unos USD 0,21. Con caché (90 % de lecturas a USD 0,01, 10 % no cacheado, 0,1 millón escrito a USD 0,125 por millón): unos USD 0,05. Con Haiku 4.5 sin caché: unos USD 1,58. A eso se suma el minuto de runner: 10 minutos Linux 2 núcleos = USD 0,06. Los supuestos (pasos, tamaño de contexto, proporción cacheada) no están verificados. [1][5]

## Contradicciones o dudas

- **Playwright MCP frente a CLI:** una medición de principios de 2026 (no abierta) reportó unos 114.000 tokens por tarea con MCP y unos 27.000 con CLI. La medición de Checkly, más reciente y abierta, da 48-50k frente a 45-48k. La diferencia puede deberse a la versión de la herramienta o a la tarea. Se toma la medición reciente, que es una sola tarea repetida tres veces.
- **Tarifa Linux 2 núcleos:** un resultado de búsqueda citaba USD 0,008; la página oficial dice USD 0,006. Se usa el oficial. [5]
- **Minutos incluidos:** la página oficial no da minutos sino montos en USD. Los minutos de Free, Pro y Team son derivación nuestra y deben tomarse como aproximación.

## Limitaciones

- **Efectividad en pruebas exploratorias de webs de producción:** no encontramos estudios con tasas de falsos positivos sobre aplicaciones en producción. WebProber es un caso pequeño sobre sitios académicos personales. GUITester (arXiv 2601.04500) y el estudio de "soap opera testing" (arXiv 2412.08581) aparecieron solo en resultados de búsqueda y no se abrieron; mencionan alucinaciones y reportes falsos, pero sin cifras verificadas.
- **Número de tareas de WebArena:** la búsqueda citaba 812 ejemplos; la página del paper que abrimos no lo indica, así que queda sin verificar.
- **Medición de tokens CLI frente a MCP:** una sola tarea, tres corridas, en un blog. No es un benchmark.
- **Costo de corrida:** no hay datos publicados de pasos ni de tokens por sesión de navegación de un agente. El costo real hay que medirlo con el propio proyecto, registrando tokens por corrida.
- **Contexto:** el tema es técnico. Todos los precios están en USD, como publica la fuente, y no se aplica el país.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Pricing - Claude Platform docs](https://platform.claude.com/docs/en/about-claude/pricing) | Precios de Haiku 5.5 y 4.5, cache, batch, tokenizer, overhead de browser use | Vigente a la consulta | 2026-11-27 |
| 2 | [Checkly: MCP vs CLI token efficiency](https://www.checklyhq.com/blog/mcp-vs-cli-token-efficiency/) | Tokens de contexto MCP 48-50k vs CLI 45-48k, una tarea, tres corridas | 2026-07-30 | 2026-11-27 |
| 3 | [Playwright CLI - introducción](https://playwright.dev/agent-cli/introduction) | Descripción del CLI; comparación cualitativa sin cifras | Vigente a la consulta | 2026-11-27 |
| 4 | [How use of GitHub Actions is measured - GitHub Docs](https://docs.github.com/en/billing/concepts/product-billing/github-actions) | Montos en USD de cómputo incluido por plan y tarifa de referencia Enterprise | Vigente a la consulta | 2026-11-27 |
| 5 | [Actions runner pricing - GitHub Docs](https://docs.github.com/en/billing/reference/actions-runner-pricing) | Tarifas por minuto de runners Linux, Windows y macOS | Vigente a la consulta | 2026-11-27 |
| 6 | [WebArena - arXiv 2307.13854](https://arxiv.org/abs/2307.13854) | Tasa de éxito del agente GPT-4 (14,41 %) y de humanos (78,24 %) | 2023 (ICLR 2024) | 2026-11-27 |
| 7 | [AI Agents for Web Testing: A Case Study in the Wild - arXiv 2509.05197](https://arxiv.org/html/2509.05197) | 120 sitios, 85 % de falsos positivos, 32 vs 19 bugs en 80 sitios, una corrida por sitio | 2025-09 | 2026-11-27 |

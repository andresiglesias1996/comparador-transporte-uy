---
titulo: "Issues escritos o resueltos por agentes de IA en GitHub: datos"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-25-github-issues-synthesis]]"
---

# Issues escritos o resueltos por agentes de IA en GitHub: datos

Los números de éxito dependen de la medida: en SWE-bench Verified los mejores modelos superan el 85% de issues resueltos según los tableros consultados (con diferencias fuertes entre tableros), mientras que en PRs reales de agentes en GitHub el Copilot coding agent tiene una tasa de merge de 43,04% en repos con más de 100 estrellas [1][2]. Lo que más se repite en los estudios es que un issue con alcance acotado, criterios claros y auto-contenido se resuelve y se mergea más seguido; un estudio sobre PRs de Copilot encontró que los issues de alta calidad se mergean 77,11% de las veces, contra 45,91% de los de baja calidad [3].

## Hallazgos

- **SWE-bench Verified tiene 500 issues de 12 repos de Python.** Epoch lo describe como un subconjunto validado por humanos de SWE-bench; sus evaluaciones usan 484 tareas porque 16 no corren en su infraestructura. Estima una tasa de error de 5–10% y marca el benchmark como "Flawed". [4]
- **El tope en SWE-bench Verified depende del tablero.** Vals.ai muestra a Claude Opus 5 (Mini-SWE-agent) con 97,00% el 2026-09-01, y lo marca como archivado porque "el rendimiento se saturó" [5]. Codesota muestra 87,6% para Claude Opus 4.7, enviado en abril de 2026 [6]. Codesota también dice que OpenAI dejó de reportar en Verified en septiembre de 2025 [6]. Las dos cifras no son comparables entre sí, porque cambian el arnés y el modo de ejecución.
- **Copilot tiene la tasa de merge más baja entre cinco agentes en PRs reales.** En el dataset AIDev (33.596 PRs de 5 agentes, repos con más de 100 estrellas), la tasa de merge fue: Codex 82,59%, Cursor 65,22%, Claude Code 59,04%, Devin 53,76%, Copilot 43,04% (2.139 de 4.970). [2]
- **Por qué se rechazan los PRs de agentes.** De 562 PRs rechazados analizados a mano: abandono del revisor 38%, PRs duplicados 23%, fallas de CI o tests 17%, features no pedidas 4%. [2]
- **Aceptación promedio por agente (otra medición del mismo dataset).** Codex 0,83; Cursor 0,67; Claude 0,66; Devin 0,55; Copilot 0,45. La aceptación baja en feat y fix, y es más alta en docs, build y ci. [7]
- **Calidad del issue y merge en Copilot (3.180 PRs).** Se evaluaron 32 criterios de calidad en escala 0–5. Los issues con puntaje alto en todos los criterios positivos (118) tienen merge de 77,11%; los de puntaje bajo (292), 45,91%. El paper dice "31,2% higher", pero esa cifra es la diferencia en puntos porcentuales, no un aumento relativo. [3]
- **Criterios asociados con más merge (diferencia de merge, puntaje alto vs. bajo).** Auto-contención +16,65%; alcance de la tarea +16,44%; familiaridad con la tarea +13,10%; comportamiento esperado y casos borde +10,69%; granularidad accionable +7,58%; localización del sistema o componente +7,22%; evitar ambigüedad +8,38%. [3]
- **Criterios asociados con menos merge.** Pasos de reproducción −11,53% (aunque su correlación con la calidad general es alta, Spearman 72,56%); configuración de contexto o entorno −9,4%; conciencia de dependencias −6,91%. [3]
- **Referencias externas y archivos en el issue.** Referenciar otros issues, PRs, especificaciones o documentación reduce la probabilidad de merge en 2% (RQ3). Guiar al agente sobre qué archivos o módulos tocar se asocia con +6,39% (RQ1). [3]
- **Predicción de merge desde el issue.** Un random forest sobre los criterios predice el merge con AUC mediana de 72% (RQ2). [3]
- **Underspecification (Ambig-SWE, 500 issues de SWE-bench Verified).** Los issues "naturalmente" subespecificados tienen más detalles técnicos concretos que los generados con GPT-4o: snippets de código, mensajes de error y referencias a archivos o líneas. Algunos issues naturales son tan vagos como los generados. [8]
- **Preguntar al usuario mejora el resultado.** En la configuración interactiva, Claude Sonnet 4 resuelve 41,8% y Claude Sonnet 3.5 39,6%; el paper dice que la interacción mejora hasta 74% en relación con la configuración no interactiva (ganancia relativa, no en puntos). [8]
- **Tiempo de merge en dotnet/runtime (878 PRs de Copilot coding agent, 2025-05-19 a 2026-03-22).** 535 mergeados, 253 cerrados sin merge, 90 abiertos; tasa de éxito 67,9%. Mediana de tiempo a merge de 2 días; promedio "algo más de una semana". El 58% se mergea en menos de tres días. [9]
- **Antigüedad del issue al asignarlo al agente.** De 464 PRs con issue vinculado, la mediana de antigüedad es 11 días y el promedio 382 días; 38,8% se asignaron el mismo día. Los issues creados para el agente o triados al llegar (mediana de 2,7 horas) se resuelven más rápido. [9]
- **Métricas de tiempo que expone GitHub.** La API de métricas de uso tiene `median_minutes_to_merge_copilot_authored` (PRs creados por el coding agent, según la nota de febrero de 2026) y `median_minutes_to_merge_copilot_reviewed` (PRs revisados por Copilot). La nota del 2026-04-08 no publica valores. [10]

## Contradicciones o dudas

- **Tasa de merge de Copilot: 43% vs. 68%.** El estudio sobre repos populares da 43,04% [2]. El caso de dotnet/runtime da 67,9% [9]. Son poblaciones distintas (un repo grande con criterios de asignación, frente a repos con más de 100 estrellas). Hay además una cifra de 68,0% sobre 2.194 PRs que vimos solo en un resumen de búsqueda, sin abrir (ver Limitaciones).
- **Pasos de reproducción: positivo o negativo.** En el estudio de Copilot, tener pasos de reproducción se asocia con menos merge (−11,53%) [3]. La práctica de .NET dice que un repro esperado es un buen criterio para asignar un issue al agente [9]. Las dos fuentes no se contradicen del todo (una mide calidad general, la otra recomienda una práctica), pero no hay una respuesta única.
- **Archivos mencionados.** Según Ambig-SWE, los issues naturales tienen más referencias a archivos y líneas [8]; según el estudio de Copilot, guiar al agente sobre archivos suma +6,39% [3]; referenciar artefactos externos resta 2% [3]. No se encontró un experimento que varíe la presencia de rutas de archivo manteniendo el resto fijo.
- **Tope de SWE-bench Verified.** 97,00% (Vals.ai, 2026-09) [5] y 87,6% (Codesota, 2026-04) [6] no son comparables; la diferencia se debe, en parte, a arnés y modo de ejecución. Como SWE-bench Verified está saturado, el número de referencia conviene tomarlo del tablero oficial, que no pudimos leer (ver Limitaciones).

## Limitaciones

- **Sin datos de Uruguay ni de Latinoamérica.** Todos los datos de este informe son de GitHub y de benchmarks internacionales. Se usan como referencia externa; no sirven para estimar nada en el proyecto de Uruguay.
- **Tablero oficial de SWE-bench no leído.** swebench.com se abrió, pero la página truncada no mostró cifras de Verified. No pudimos confirmar el tope oficial. Vals.ai y Codesota son tableros de terceros.
- **Tiempo de resolución de PRs de Copilot en minutos no verificado.** La API de métricas tiene los campos, pero la nota de GitHub no publica valores, y no encontramos un estudio con la mediana de Copilot coding agent.
- **Artículo de 2026-07 sobre PRs agénticos.** arXiv 2607.21832 se abrió, pero el PDF no se pudo leer. No tenemos sus números de tiempo a merge por agente ni sus hallazgos sobre tamaño de cambios.
- **Artículo sobre archivos y localización (2605.26177, RepoMirage).** Se abrió el PDF, pero el texto no se pudo extraer. No verificamos la cifra de "más de 80% de instancias con edición de un solo archivo" ni la de localización de 76%.
- **Artículos vistos solo en resúmenes de búsqueda (no abiertos, no se usan en los hallazgos).** Un estudio de 2026 sobre Copilot con 68,0% de aceptación sobre 2.194 PRs (arXiv 2602.08915). Un estudio de causas de fallo (arXiv 2509.13941) que dice que la relación entre longitud del issue y éxito es inconsistente. El estudio TRAJEVAL (arXiv 2603.24631), que dice que el recall de archivos relevantes predice el éxito. El tablero PRarena, que da 96,04% de éxito de Copilot sobre 1.535.939 PRs (no comparable con los estudios académicos). Todos son "sin verificar".
- **No existe un estudio que mida calidad de issues escritos por LLMs.** La búsqueda arrojó trabajos sobre desarrolladores que usan ChatGPT en issues, no sobre issues escritos por LLM. Queda sin cubrir.
- **Dataset AIDev: sin número de repos.** El paper de agentes dice solo "más de 100 estrellas" (2.807 repos según arXiv 2602.02345, fila 7).
- **Fechas de los papers de Ambig-SWE.** La fecha exacta de la versión v2 no quedó clara en la página; se usa 2025-02 por el identificador arXiv.
- **Tiempo de resolución en SWE-bench.** No encontramos datos de tiempo (minutos por tarea) para agentes en SWE-bench Verified; solo tasas de éxito.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [SWE-bench Verified (Epoch AI)](https://epoch.ai/benchmarks/swe-bench-verified) | 500 tareas, 484 usadas, 12 repos de Python; error 5–10%; changelog 2026-03-06 | 2026-03 | 2026-11-25 |
| 2 | [Where Do AI Coding Agents Fail? (arXiv 2601.15195)](https://arxiv.org/html/2601.15195) | AIDev: 33.596 PRs, tasas de merge por agente (Copilot 43,04%), causas de rechazo | 2026-01-21 | 2026-11-25 |
| 3 | [What Makes a GitHub Issue Ready for Copilot? (arXiv 2512.21426)](https://arxiv.org/html/2512.21426) | 3.180 PRs de Copilot; 32 criterios; merge 77,11% vs 45,91%; criterios positivos y negativos; AUC 72% | 2025-12-24 | 2026-11-25 |
| 4 | [SWE-bench Verified (Epoch AI)](https://epoch.ai/benchmarks/swe-bench-verified) | Ver fila 1 (mismo dato, usado en hallazgos de tope y tamaño) | 2026-03 | 2026-11-25 |
| 5 | [SWE-bench Verified (Vals.ai, archivado)](https://www.vals.ai/benchmarks/swebench) | Claude Opus 5 con 97,00% (2026-09-01); benchmark archivado por saturación | 2026-09-01 | 2026-11-25 |
| 6 | [SWE-bench Verified (Codesota)](https://www.codesota.com/benchmark/swe-bench-verified) | Claude Opus 4.7 con 87,6% (abril 2026); OpenAI dejó de reportar en Verified (sept. 2025) | 2026-04 | 2026-11-25 |
| 7 | [A Task-Level Evaluation of AI Agents in Open-Source Projects (arXiv 2602.02345)](https://arxiv.org/html/2602.02345) | Aceptación promedio por agente (Copilot 0,45); aceptación por tipo de tarea; sin datos de tiempo | 2026-02-02 | 2026-11-25 |
| 8 | [Ambig-SWE: Interactive Agents to Overcome Underspecificity (arXiv 2502.13069v2)](https://arxiv.org/html/2502.13069v2) | Issues subespecificados; diferencias entre issues naturales y generados; resolución con interacción (41,8% Sonnet 4) | 2025-02 | 2026-11-25 |
| 9 | [Ten months with CCA in dotnet/runtime (Microsoft .NET Blog)](https://devblogs.microsoft.com/dotnet/ten-months-with-cca-in-dotnet-runtime/) | 878 PRs, 535 mergeados, éxito 67,9%; mediana de 2 días a merge; antigüedad de issues; criterios de asignación | 2026-03-23 | 2026-11-25 |
| 10 | [Copilot-reviewed pull request merge metrics now in the usage metrics API (GitHub Changelog)](https://github.blog/changelog/2026-04-08-copilot-reviewed-pull-request-merge-metrics-now-in-the-usage-metrics-api) | Campos de mediana de minutos a merge (Copilot revisado y creado por Copilot); sin valores | 2026-04-08 | 2026-11-25 |
| 11 | [SWE-bench (swebench.com)](https://www.swebench.com/) | Abierta; solo se leyeron nombres de tableros (Verified, Multimodal, Multilingual, Lite, Full); sin cifras extraídas | Sin fecha en la página | 2026-11-25 |
| 12 | [RepoMirage (arXiv 2605.26177, PDF)](https://arxiv.org/pdf/2605.26177) | Abierto, pero el texto no se pudo extraer; sin datos usados | 2026-05 (ID arXiv) | 2026-11-25 |


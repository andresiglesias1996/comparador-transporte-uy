---
titulo: "Dogfooder con IA: práctica"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-27-ai-dogfooder-synthesis]]"
---

# Dogfooder con IA: práctica

Un agente que recorre la web con un navegador real encuentra sobre todo fricción de UX y estados vacíos, no fallas duras. Los equipos que lo usaron lo combinan con tests deterministas como base de CI y con monitoreo de errores de producción, porque el agente no ve los bugs que solo aparecen con datos reales o acciones raras [1][3]. Un equipo con 200+ flujos agénticos concluyó que el agente sirve para exploración y depuración puntual, no para CI de alta frecuencia [1].

## Hallazgos

- **Dónde sirve el agente y dónde no:** Slack resume la diferencia así: "Tests enforce journeys. Agents verify goals." Recomienda tests deterministas como base de CI, con agentes como capa superior para exploración, depurar flujos inestables y reproducir bugs de producción [1].
- **Repetibilidad:** solo cerca del 20 % de las corridas siguió la misma secuencia de acciones. Llegan al mismo objetivo por caminos distintos, lo que sirve para explorar pero hace los resultados menos repetibles [1].
- **Confiabilidad según la vía:** en Slack, Playwright MCP tuvo 0 % de fallas en un flujo corto y cerca de 12 % en uno largo; la CLI falló entre 12 % y 20 %, sobre todo por autenticación, tiempos de navegación y sesiones. Los tests generados fallaron 48 % en el flujo largo, después de completar 70–80 % del recorrido [1].
- **Costo por turnos:** la CLI promedió unos 85 turnos y MCP unos 40–60; cada turno reenvía el contexto, y los snapshots del navegador eran la mayor carga. Slack no optimizó tokens y sugiere caché de prompts, compactación de contexto y menos snapshots [1].
- **Mismo resultado de tokens, otra conclusión:** Checkly corrió la misma tarea tres veces en sesiones nuevas de Claude Code y midió entre 48–50k tokens (MCP) y 45–48k (CLI). Concluye que la diferencia ya no es grande, porque Claude Code carga herramientas MCP bajo demanda y Playwright MCP guarda los snapshots en disco [2].
- **Dogfooding periódico con un agente propio:** un desarrollador corre un agente cada 3 horas con instrucciones en markdown, una API expuesta como MCP y Playwright. Revisa API, UI en móvil y modo oscuro, el estado vacío de un usuario nuevo, y `tsc --noEmit`. Lo que encuentra lo reporta a Discord y, si no lo arregla, lo deja como issue [3].
- **Falsos "arreglados":** el mismo autor reporta que el agente dio por resuelto algo que no lo estaba cerca del 30 % de las veces. Lo que cambió el resultado fue una regla dura: no abrir PR si los tests no pasan. Dice que la confianza del agente no sirve como señal, solo el resultado de los tests [3].
- **Prompt injection desde la página:** las vías que documenta Promptfoo son comentarios HTML, texto oculto con CSS (`display:none`) que sobrevive a la limpieza de `<script>` y `<style>`, e instrucciones escritas como consejo normal en el texto. Recomienda probarlo con estrategias automatizadas y revisar la "trifecta letal": acceso a datos privados, contenido no confiable y capacidad de comunicarse hacia afuera [4].
- **Diferencias por modelo:** según Promptfoo, Claude resiste mejor los comentarios HTML que GPT-4o y GPT-4.1, y la inyección en prosa semántica fue la más difícil de defender, incluso en Claude y Gemini [4].

## Contradicciones o dudas

- **MCP o CLI:** Slack encontró MCP más confiable que la CLI; Checkly dice que el costo de tokens es parecido y que la elección es de preferencia. No son incompatibles: miden cosas distintas (confiabilidad en un flujo, tokens en una tarea simple) y ninguno midió el otro eje.
- **Duplicados y falsos positivos:** el artículo del desarrollador no describe cómo evita duplicados ni cómo suprime hallazgos repetidos [3]. Slack tampoco habla de deduplicación. No encontré en las fuentes abiertas un método comprobado.
- **Tamaño de muestra:** Slack prueba dos flujos en un workspace de prueba con datos no productivos [1]; Checkly prueba una tarea tres veces [2]. Ninguno cubre varias ventanas ni escenarios entre workspaces.

## Limitaciones

- **Sin abrir (solo snippets de búsqueda):** Trimble ("polite but shallow" en la primera versión de su explorador), la guía de Playwright MCP en modo agente, el caso de Skool sobre exploración no determinista, y varios artículos de charters y personas. No los uso como fuente.
- **Charters y personas:** solo encontré un paper de 2026 (PersonaTester) que sugiere que las personas aumentan los bugs encontrados, y un capítulo de libro sobre charters. No los abrí, así que no reporto cifras.
- **Fechas:** el post del desarrollador dice "Posted Apr 8" sin año [3].
- **Ataques de prompt injection con porcentajes de éxito** (WASP, BrowseSafe) aparecieron solo en resultados de búsqueda sin abrir; no uso sus números.
- **Costos:** Slack cita $15–30 por corrida [1]; es un dato de una sola organización y no lo tomo como referencia general (ángulo data).

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Slack Engineering: Agentic testing, where agents fit in the E2E testing stack](https://slack.engineering/agentic-testing-where-agents-fit-in-the-e2e-testing-stack/) | Roles de agente vs tests deterministas, repetibilidad, confiabilidad MCP/CLI, turnos y costo | 2026-06 | 2026-11-27 |
| 2 | [Checkly: CLIs are more token-efficient than MCP. Or are they?](https://www.checklyhq.com/blog/mcp-vs-cli-token-efficiency/) | Tokens similares en MCP y CLI con Claude Code; causas del cambio | 2026-07-30 | 2026-11-27 |
| 3 | [DEV: I have an AI agent that tests my own product every 3 hours](https://dev.to/toshipon/i-have-an-ai-agent-that-tests-my-own-product-every-3-hours-916) | Setup de dogfooding periódico, reporte, falsos "arreglados", límites | 2026-04-08 (año no visible) | 2026-11-27 |
| 4 | [Promptfoo: Indirect prompt injection in web agents](https://www.promptfoo.dev/blog/indirect-prompt-injection-web-agents/) | Vías de inyección desde la página y recomendaciones de prueba | 2026-02-06 | 2026-11-27 |

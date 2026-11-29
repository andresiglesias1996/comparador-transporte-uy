---
titulo: "GitHub issues con agentes: síntesis"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-29
responsable: Andrés
relacionados:
  - "[[2026-11-25-github-issues-official]]"
  - "[[2026-11-25-github-issues-data]]"
  - "[[2026-11-25-github-issues-practice]]"
  - "[[technical-pending]]"
---

# GitHub issues con agentes: síntesis

**Para un agente, el issue es el prompt.** Lo que más sube la probabilidad de que un agente lo resuelva bien es que el issue sea
**autocontenido, con alcance chico y criterios de aceptación verificables**: en 3.180 PRs de Copilot, los issues mejor escritos
se mergearon un **77%** contra un **46%** de los peor escritos. Un issue vago produce un PR "plausible y equivocado".

Notas de los investigadores: [[2026-11-25-github-issues-official]] · [[2026-11-25-github-issues-data]] · [[2026-11-25-github-issues-practice]]

## Qué debe tener un issue para un agente

| Sección | Para qué | Fuente |
| --- | --- | --- |
| Contexto y objetivo | El agente no sabe nada fuera del issue; enlazar notas de la base de conocimiento | [1] [2] |
| Criterios de aceptación verificables | Son la definición de "terminado"; el agente para al cumplirlos | [1] [3] |
| Dónde (archivos o módulos) | Acota la búsqueda y el cambio | [1] [4] |
| Fuera de alcance | Evita que el agente se expanda; una fuente la considera la sección más valiosa | [4] |
| Tests requeridos | Definidos antes de escribir el código | [4] [5] |
| Tamaño | Un issue = un PR, unas 20 líneas de descripción | [4] |

## Herramientas de GitHub

- **Issue forms** (plantillas YAML con campos obligatorios) para forzar esas secciones [6].
- **Sub-issues:** hasta 100 por issue padre y 8 niveles; se crean con `gh issue create` y se asocian con `gh issue edit` [7] [8].
- **Issue types:** task, bug y feature por defecto.
- **Copilot coding agent:** se le asigna un issue y abre un PR; solo responde a personas con acceso de escritura [1] [9].
- **Claude Code GitHub Actions:** responde a `@claude` en issues y PRs; consume minutos de Actions y tokens [10].

## Datos

| Dato | Valor | Fuente |
| --- | --- | --- |
| Merge de PRs de Copilot en repos públicos | 43% (2.139 de 4.970), el más bajo de 5 agentes | [11] |
| Merge del agente de Copilot en dotnet/runtime | 68% (535 de 878), mediana de 2 días | [12] |
| Issues bien vs mal escritos (Copilot) | 77% vs 46% de merge | [3] |
| Pasos de reproducción en el issue | Asociados a −11,5% de merge (contradice prácticas de .NET) | [3] |

## Flujos que usan los equipos

1. Un agente redacta el issue, una persona lo aprueba con una etiqueta, otro agente lo implementa, y una persona revisa el PR [13].
2. Empezar por tareas de bajo riesgo (tests, documentación, refactors) y dejar para después autenticación, pagos o cambios de esquema [5].

## Contradicciones

- **Pasos de reproducción:** el estudio los asocia con menos merges; el equipo de .NET los recomienda. Probablemente depende del tipo de tarea (bugs vs features).
- **Rankings de SWE-bench:** los tableros no coinciden entre sí (87,6% vs 97%), así que no sirven para comparar agentes con precisión.

## Propuestas para la base (aplicadas el 2026-11-25)

1. Crear `.github/ISSUE_TEMPLATE/tarea-agente.yml` con: contexto (con enlaces a las vaults), criterios de aceptación, archivos, fuera de alcance y tests.
2. Agregar a la nota `roles` (hoy reemplazada por las skills) un rol "Redactor de issues": convierte las propuestas de las síntesis en issues con esa plantilla; una persona los aprueba.
3. Un issue por cada "propuesta para la base" de las síntesis de investigación, empezando por cargar `current-values`.
4. Registrar el flujo en un ADR de trabajo con issues y agentes.

## Fuentes

| # | Fuente | Qué respalda |
| --- | --- | --- |
| 1 | [GitHub Docs: mejores resultados con Copilot coding agent](https://docs.github.com/en/copilot/tutorials/coding-agent/get-the-best-results) | Qué poner en el issue |
| 2 | [Justin Paul: escribir issues para humanos y agentes](https://www.jpaul.me/2026/07/the-workflow-issues-task-layer/) | Contexto y criterios |
| 3 | [arXiv 2512.21426: qué hace que un issue esté listo para Copilot](https://arxiv.org/html/2512.21426) | 77% vs 46% |
| 4 | [DEV: cómo escribir un ticket que un agente pueda resolver](https://dev.to/tacoda/how-to-write-a-ticket-an-agent-can-act-on-52ic) | Plantilla y fuera de alcance |
| 5 | [Programming Insider: darles tickets, no las llaves](https://programminginsider.com/ai-coding-agents-in-a-small-team-hand-them-tickets-not-the-keys/) | Por dónde empezar |
| 6 | [GitHub Docs: sintaxis de issue forms](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) | Plantillas YAML |
| 7 | [GitHub Docs: sub-issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues) | Límites de sub-issues |
| 8 | [GitHub CLI: gh issue create](https://cli.github.com/manual/gh_issue_create) | Crear issues desde la terminal |
| 9 | [GitHub Blog: asignar issues al coding agent](https://github.blog/ai-and-ml/github-copilot/assigning-and-completing-issues-with-coding-agent-in-github-copilot/) | Flujo de Copilot |
| 10 | [Claude Code: GitHub Actions](https://code.claude.com/docs/en/github-actions) | `@claude` en issues |
| 11 | [arXiv 2601.15195: dónde fallan los agentes](https://arxiv.org/html/2601.15195) | Tasas de merge por agente |
| 12 | [.NET Blog: diez meses con el coding agent](https://devblogs.microsoft.com/dotnet/ten-months-with-cca-in-dotnet-runtime/) | Caso dotnet/runtime |
| 13 | [madewithlove: la ingeniería con agentes es un cuello de botella](https://madewithlove.com/blog/agentic-engineering-is-a-bottleneck/) | Flujo con aprobación humana |

El resto de las fuentes está en cada nota de investigador.

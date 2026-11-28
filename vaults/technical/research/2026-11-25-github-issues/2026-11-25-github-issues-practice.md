---
titulo: "Cómo escriben issues los equipos que trabajan con agentes de IA: práctica"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-25-github-issues-synthesis]]"
---

# Cómo escriben issues los equipos que trabajan con agentes de IA: práctica

Los equipos que describen su práctica coinciden en que el issue es el brief del agente: título concreto, criterios de aceptación verificables, "fuera de alcance" explícito y las rutas de los archivos a tocar. Lo más repetido es que el criterio de aceptación es la definición de "terminado" para el agente, y que un criterio vago produce un PR que parece correcto y no lo es [1]. Para dividir el trabajo, la práctica es un issue por PR, con tareas chicas que sigan un patrón existente del proyecto, y empezar por tests, docs o refactors mecánicos [3][6].

## Hallazgos

- **Plantilla mínima, según un post de julio de 2026:** título específico, contexto, criterios de aceptación ("la parte más valiosa"), alcance y fuera de alcance, y etiquetas pocas y confiables. El autor dice que "cinco etiquetas en las que confiás valen más que treinta en las que no". [1]
- **Plantilla para agentes con "Where" y "Out of scope":** qué cambia (uno o dos renglones), en qué archivos (con líneas cuando aplique), fuera de alcance (archivos, refactors y mejoras que el agente no debe tocar), criterios verificables y notas. Un ticket típico tiene unas 20 líneas y uno complejo hasta unas 40. [2]
- **Criterios de aceptación con ejemplo:** en vez de "arreglar el comando done", "un índice fuera de rango imprime un error claro y termina con código distinto de cero". Los agentes leen los criterios literalmente y se detienen al cumplirlos. [1]
- **Tests en el issue:** definir qué test debe existir antes de escribir el ticket. Si no se puede decir qué asertaría el test, todavía no se sabe qué se pide. [2] Otra plantilla agrega "criterio de salida" (un test que pasa, un linter, un cambio visible): sin eso el agente no sabe cuándo parar. [4]
- **Tamaño:** "un ticket por pull request", con un diff que un revisor pueda leer de una vez. Si el agente devuelve un cambio enorme, se cierra y se parte el ticket. [3]
- **Ambigüedad:** si la tarea tiene una pregunta de diseño abierta, la decide una persona, a veces partiéndola en sub-issues; algunas piezas pueden quedar listas para un agente. Forzar criterios concretos sobre una pregunta abierta "solo esconde la pregunta". [1]
- **Qué tareas dar primero:** tests unitarios, refactors mecánicos, endpoints o fixtures que siguen un patrón existente, migraciones, docs de funciones existentes y arreglar checks de CI fallidos. Al principio conviene evitar schema de base de datos, autenticación y pagos. [3]
- **Prueba del nuevo integrante:** si alguien nuevo no puede terminar el ticket sin preguntar, el agente va a adivinar en vez de preguntar. [3]
- **Enlazar la documentación del proyecto:** un archivo de instrucciones versionado (convenciones, comandos de build y test, qué no tocar) más el issue con la tarea específica. "Tu configuración commiteada más el issue es todo el brief." [1] Un equipo pone en el issue rutas de archivos "para empezar" para no hacer recorrer todo el repo al agente. [4] En HubSpot, un plan con referencias a los archivos a modificar da mejores resultados que una descripción general. [5]
- **Flujo "un agente escribe el issue, otro lo implementa, un humano aprueba" (caso con etiquetas):** un agente PM abre el issue con la especificación y la etiqueta `ai-passport-review`; una persona aprueba cambiando la etiqueta a `ai-ready`; un agente ingeniero implementa y abre PR; un agente de QA lo prueba; un agente revisor da el visto bueno final; `ai-stuck` pide intervención humana. El autor lo resume así: "la IA propone, la humana valida". Es un "early step" y no reporta métricas. [7]
- **Flujo con planificador y revisores automáticos (documentación de un proveedor):** un agente planificador parte el ticket en piezas con criterios de aceptación; agentes desarrolladores implementan cada pieza; agentes revisores verifican cada una contra sus criterios; un humano aprueba o rechaza el PR, y el texto dice que "un humano es responsable". [8]
- **Caso con issues viejos asignados a un agente:** un mantenedor asignó issues abiertos hacía años a Copilot, con hasta cinco PRs en paralelo. Otro agente (Codex) revisaba cada PR, y el autor pedía a Copilot que atendiera esas observaciones. Al final habilitaba auto-merge con los tests de la rama protegida. Recomienda "empezar con pocos issues sencillos y escalar de a poco". [6]
- **Revisión humana:** el agente abre un PR en borrador y publica avances ahí; el PR no se marca como listo para revisar de forma automática (en HubSpot se intentó y a muchos equipos no les gustó). [5]

### Errores comunes que reportan los equipos

- **Issue escrito para el autor y no para un extraño.** "La mayoría de los issues están mal escritos porque están escritos para quien los escribe". Ejemplo malo: "el comando done está roto, arreglalo". [1]
- **Criterios vagos:** el agente produce un PR "confiado, plausible y equivocado". [1]
- **Alcance sin límites:** el agente cambia archivos fuera del alcance o hace refactors no pedidos, y el diff se vuelve difícil de revisar. Por eso la sección "fuera de alcance" es la que más valor tiene según una de las fuentes. [2][3]
- **Declarar "terminado" con el build roto, o no abrir el PR.** Un equipo reporta agentes que daban la tarea por cerrada con el build fallando, y otros que se olvidaban de crear el PR; lo resolvieron con pasos determinísticos (crear rama y PR en borrador antes de que arranque el agente) y con hooks que impiden terminar antes de tiempo. [5]
- **Tests incompletos y estilo del proyecto:** en el caso de Copilot con issues viejos, los tests casi siempre se quedaban cortos en casos borde, faltaba la entrada de changelog y había que ajustar el estilo o la arquitectura. [6]
- **Dependencias o métodos inventados:** los type checks y los tests atrapan muchos, no todos. [3]
- **Inyección de prompt en el issue o en contenido web.** El filtrado de entradas ayuda pero no garantiza nada. [3]
- **Backlog viejo:** "un backlog lleno de issues ya resueltos hace meses es peor que no tener backlog". [1]
- **Asignar al agente no es delegar la aprobación:** la salida llega como PR revisable. [1]
- **Issues basura de terceros:** en la práctica documentada, el problema de reportes generados por IA de baja calidad aparece sobre todo en reportes de seguridad y bug bounties. Linus Torvalds dice que la lista de seguridad del kernel es "casi completamente inmanejable" por duplicados (mayo de 2026). GitHub pide validar los hallazgos de IA con prueba de concepto e impacto concreto antes de reportar. [9] No encontré un caso documentado de agentes que creen issues basura dentro de un equipo propio.

## Contradicciones o dudas

- **Dónde está la compuerta humana:** el caso con etiquetas pone la aprobación en la especificación, antes de que empiece la implementación [7]. El caso de planificador pone la aprobación en el PR [8]. Son compatibles, pero no hay consenso sobre cuál es el punto que importa más.
- **¿Hace falta una sección de tests aparte?** Una plantilla la pide como sección propia [2]; otra la integra en los criterios de aceptación y no la separa [1]; otra la trae como "criterio de salida" [4].
- **Tamaño:** una fuente dice unas 20 líneas por issue y otra no fija tamaño, sino que el criterio es un PR legible en una sentada [2][3]. No son contradictorios, pero no hay una cifra común.
- **Claude Code y Copilot:** el post de Programming Insider dice que el sandbox de Claude Code cubre solo los comandos de shell y que las herramientas de archivos necesitan reglas de denegación aparte. Es una afirmación de un blog y no la verifiqué en la documentación oficial (ángulo A). [3]

## Limitaciones

- **Ninguna plantilla específica para Claude Code** apareció en las fuentes abiertas. Las plantillas son genéricas o de Copilot, y varias son de autores individuales.
- **Fuentes con fecha dudosa:** el post de DEV no muestra el año (dice "Posted Jun 2") [2]; la plantilla de Kinde no tiene fecha [4]; la documentación de Astronomer es de un proveedor y no tiene fecha [8].
- **Fuentes que no pude abrir:** Axios devolvió 403 sobre el tema de spam de IA a proyectos open source; no lo usé. [no abierta]
- **Documentación oficial de GitHub sobre buenas prácticas de Copilot:** la encontré en la búsqueda pero queda para el ángulo A (documentación oficial) y no la usé.
- **Estudio de criterios de issues para Copilot (arXiv 2512.21426):** apareció en la búsqueda, pero es un estudio con números y corresponde al ángulo B. No lo usé.
- **Sin datos de Uruguay:** el tema es práctica de ingeniería de software y no depende del país. Las fuentes son en inglés y no hay mercado local que comparar. Las reglas de negocio del proyecto no aplican acá.
- **Ninguna fuente medió resultados** (cuántos issues se resolvieron bien, cuánto tiempo ahorró el revisor). Son relatos de experiencia.
- La base de conocimiento del proyecto (`search.ps1 "issues agentes IA"`) solo devolvió notas de arquitectura y testing, sin nada sobre escritura de issues.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Justin Paul, "Who Picks This Up? Writing Issues for a Team of Humans and Agents"](https://www.jpaul.me/2026/07/the-workflow-issues-task-layer/) | Plantilla, criterios de aceptación, fuera de alcance, errores comunes, archivo de instrucciones | 2026-07 | 2026-11-25 |
| 2 | [DEV Community, "How to write a ticket an agent can act on"](https://dev.to/tacoda/how-to-write-a-ticket-an-agent-can-act-on-52ic) | Plantilla "Where" y "Out of scope", tests requeridos, tamaño del ticket | Sin año verificado (Jun 2) | 2026-11-25 |
| 3 | [Programming Insider, "AI Coding Agents in a Small Team: Hand Them Tickets, Not the Keys"](https://programminginsider.com/ai-coding-agents-in-a-small-team-hand-them-tickets-not-the-keys/) | Prueba del nuevo integrante, tipos de tickets para empezar, un ticket por PR, revisión y riesgos | 2026-11 | 2026-11-25 |
| 4 | [Kinde, "Agent-ready issue templates"](https://kinde.com/learn/ai-for-software-engineering/ai-agents/agent-ready-issue-templates-write-work-the-agent-can-finish/) | Plantillas por tipo de tarea, criterio de salida, rutas de archivos | Sin fecha | 2026-11-25 |
| 5 | [Stephan Lensky, "Cloud Coding Agents at HubSpot"](https://hubspot.engineering/blog/cloud-coding-agents-at-hubspot/) | Plan previo con referencias a archivos, PR en borrador, fallas reportadas | 2026-01 | 2026-11-25 |
| 6 | [Marc Zonca, "Agentic scientific software development" (healpy)](https://raw.githubusercontent.com/zonca/zonca.dev/main/posts/2025-11-10-agentic-scientific-software-development.md) | Issues viejos asignados a Copilot, revisión con Codex, auto-merge, errores recurrentes, consejo de empezar chico | 2025-11 | 2026-11-25 |
| 7 | [Peter Eysermans, madewithlove, "Agentic engineering is a bottleneck"](https://madewithlove.com/blog/agentic-engineering-is-a-bottleneck/) | Flujo PM agente, aprobación humana y etiquetas de estado | 2026-04 | 2026-11-25 |
| 8 | [Astronomer, reference architecture for agentic software development (docs del proveedor)](https://www.astronomer.io/docs/airflow/reference-architecture-agentic-software-development.md) | Planificador, desarrolladores, revisores, aprobación humana, tamaño de piezas | Sin fecha | 2026-11-25 |
| 9 | [Help Net Security, "Problems with AI-assisted vulnerability research"](https://www.helpnetsecurity.com/2026/05/18/problems-with-ai-assisted-vulnerability-research/) | Reportes basura generados con IA (Linux, GitHub, cURL) y medidas propuestas | 2026-05 | 2026-11-25 |

---
titulo: "GitHub Issues con agentes: oficial"
tipo: investigacion
area: flujo-de-trabajo
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-25-github-issues-synthesis]]"
---

# GitHub Issues con agentes: oficial

Ángulo A (documentación oficial). Para organizar el trabajo, GitHub ofrece issue forms en YAML (en `.github/ISSUE_TEMPLATE`), sub-issues (hasta 100 por padre y 8 niveles) y issue types (hasta 25 por organización o cuenta). Para que un agente lo resuelva, GitHub indica que el issue funciona como prompt y debe tener descripción, criterios de aceptación y, si se conocen, archivos a cambiar; Copilot coding agent y Claude Code GitHub Actions (`@claude`) leen el issue y los comentarios de la forma que se describe en Hallazgos [4][6][7][8].

## Hallazgos

### Organizar el trabajo (GitHub Issues)

- Los issue forms son archivos YAML en `/.github/ISSUE_TEMPLATE`. Las claves de primer nivel obligatorias son `name`, `description` y `body`; opcionales: `assignees`, `labels`, `title`, `type` y `projects` (formato `PROPIETARIO/NUMERO`). [1]
- Tipos de elementos de `body`: `markdown` (texto instructivo), `input` (una línea), `textarea` (varias líneas, con `render`), `dropdown` (con `options`, y `multiple: true` opcional), `checkboxes` (cada opción puede tener `required: true`) y `upload`. La obligatoriedad se marca con `validations: required: true`. [1]
- Los issue forms están en "public preview" y "subject to change". No sirven para pull requests (para eso, plantilla de PR). [1]
- Sub-issues: se crean desde el issue padre ("Create sub-issue") o con `gh issue create --parent`; se asocian con `gh issue edit PADRE --add-sub-issue SUB`. Límite: "up to 100 sub-issues per parent issue" y "up to eight levels of nested sub-issues". [5]
- Issue types: por defecto hay tres (task, bug, feature), editables. Límite: "up to 25 issue types that you can apply to issues". [6]
- GitHub recomienda dividir issues grandes en sub-issues para obtener PR más chicos y explicitar dependencias ("blocked by" / "blocking"). Labels y milestones sirven para mostrar cómo los issues chicos contribuyen a una meta; la página no da una estructura concreta. Projects se actualiza solo con assignees, milestones y labels (campos de fuente única). [7]
- `gh issue create` tiene estas flags: `-t/--title`, `-b/--body`, `-F/--body-file` (acepta `-` para stdin), `-l/--label`, `-m/--milestone` (por nombre), `-a/--assignee` (por login, `@me` para uno mismo), `-p/--project` (por título; requiere el scope `project`), `-T/--template` (nombre de plantilla como texto inicial) y `-w/--web`. [4]

### Escribir un issue para un agente

- Copilot coding agent: "it's useful to think of the issue you assign to Copilot as a prompt". Hay que incluir una descripción clara del problema o trabajo, criterios de aceptación completos (por ejemplo, si se esperan tests) y, si se conocen, los archivos a cambiar. Los paths son opcionales: "the agent can often discover the right code on its own". [2]
- Copilot coding agent: arrancar con tareas chicas (bugs, cambios de UI, tests, docs, deuda técnica). Cosas para no delegar: refactors amplios que requieren mucho contexto, trabajo ambiguo, cambios con mucha lógica de negocio, incidentes en producción, trabajo sensible de seguridad o PII. [2]
- Copilot coding agent: el contexto del repo va en archivos como `.github/copilot-instructions.md`, instrucciones por path, `AGENTS.md`, `CLAUDE.md` o `GEMINI.md` (cómo compilar, probar, validar). [2]
- Copilot coding agent: asignar el issue como a una persona, desde github.com, la app móvil o `gh`. Copilot agrega una reacción 👀, abre una rama y un PR que actualiza mientras trabaja. Usa el contenido del issue, el contexto de issues o PR relacionados, las instrucciones del repo e imágenes del issue. [8]
- Copilot coding agent: solo responde a comentarios de personas con acceso de escritura. Para iterar, se menciona `@copilot` en comentarios del PR; conviene agrupar la revisión con "Start a review" porque Copilot arranca al enviar cada comentario. [2]
- Claude Code GitHub Actions: en modo interactivo, Claude responde a `@claude` en comentarios de issues o PR, en una review, o en el cuerpo o título de un issue recién abierto. Responde con un comentario en el mismo issue o PR y lo actualiza mientras trabaja. [3]
- Claude Code GitHub Actions: el usuario que dispara la acción debe tener acceso de escritura (salvo que se configure `allowed_non_write_users`). Los bots se rechazan salvo que estén en `allowed_bots`. [3]
- Claude Code GitHub Actions: instalación rápida con `/install-github-app` (solo repos de github.com; requiere permisos de admin), que crea el secreto `ANTHROPIC_API_KEY` o `CLAUDE_CODE_OAUTH_TOKEN`. Manual: instalar la GitHub App, agregar el secreto y copiar el workflow `examples/claude.yml`. El trigger es `trigger_phrase` (por defecto `@claude`). [3]
- Claude Code GitHub Actions: consume minutos de GitHub Actions y tokens de API. Para bajar costos: pedidos concretos con `@claude`, plantillas de issue con contexto, `CLAUDE.md` conciso, `--max-turns` en `claude_args` y timeouts. [3]
- Claude Code GitHub Actions: se recomienda un `CLAUDE.md` en la raíz con normas de estilo y reglas del proyecto, que Claude lee al crear PRs. [3]

## Contradicciones o dudas

- Copilot y comentarios posteriores a la asignación: el blog oficial (2025-06-06) dice que el feedback sobre el PR "will revise the PR" y que, si se atasca, hay que "tag it in a comment and add more context" [8]. La página de docs no confirma si el agente lee los comentarios del issue escritos después de la asignación; un resultado de búsqueda (Microsoft Learn, no abierto) dice que no los ve. Sin verificar en fuente oficial abierta; tratarlo como duda. Lo seguro: el feedback fuerte va en comentarios del PR con `@copilot` [2][8].
- Modelo por defecto de Claude Code GitHub Actions: un resultado de búsqueda decía "default to Sonnet"; la página oficial abierta no nombra el modelo por defecto (dice "the Claude Code default model") y su ejemplo usa `claude-opus-5-5` [3]. No se usa el dato de búsqueda.
- Versiones de la ayuda de `gh`: un resultado de búsqueda decía que `-a @copilot` existe en versiones nuevas; la página `cli.github.com/manual/gh_issue_create` abierta no lo lista. Sin verificar en la versión instalada; conviene correr `gh issue create --help`. [4]

## Limitaciones

- Issue forms: la página abierta no dice si `required` funciona en repos privados. Un resultado de búsqueda afirmaba que solo funciona en públicos; no se verificó en la página oficial abierta. Sin verificar. [1]
- Issue types: la página no dice quién puede crearlos (solo que se crean desde Settings de la organización o del perfil). Sin verificar. [6]
- Sub-issues: la página no dice si están disponibles en todos los planes ni fechas de disponibilidad general. Un resultado de búsqueda, sin abrir, mencionaba GA en abril de 2025; no se usó. [5]
- La página oficial de Copilot sobre "assign to issue" (`docs.github.com/en/copilot/how-tos/.../assign-copilot-to-an-issue`) devolvió 404; el detalle de asignación sale del blog oficial [8]. No hay requisitos de licencia verificados.
- Página de práctica de projects: no da números ni límites [7].
- Fuentes de Copilot y Claude Code no tienen fecha de publicación en la página abierta; la fecha que figura es la del dato verificado en la página o la del blog.
- No se verificaron ejemplos concretos de issue forms completos para este proyecto (uruguayo, con notas de la base); eso queda para la síntesis y para la práctica.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Syntax for issue forms (GitHub Docs)](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) | Claves de issue forms, tipos de elementos, `validations: required`, ubicación en `.github/ISSUE_TEMPLATE`, estado "public preview" | Sin fecha en la página | 2026-11-25 |
| 2 | [Best practices / Get the best results for Copilot coding agent (GitHub Docs)](https://docs.github.com/en/copilot/tutorials/coding-agent/get-the-best-results) | Qué incluir en el issue, tareas recomendadas y no recomendadas, instrucciones del repo, comentarios con `@copilot` y acceso de escritura | Sin fecha en la página | 2026-11-25 |
| 3 | [Claude Code GitHub Actions (Claude Code docs)](https://code.claude.com/docs/en/github-actions) | Instalación, `@claude` en issues y PR, `trigger_phrase`, requisitos de escritura, costos, `CLAUDE.md` | Sin fecha en la página | 2026-11-25 |
| 4 | [gh issue create (GitHub CLI manual)](https://cli.github.com/manual/gh_issue_create) | Flags `--title`, `--body`, `--body-file`, `--label`, `--milestone`, `--assignee`, `--project`, `--template`, `--web` | Sin fecha en la página | 2026-11-25 |
| 5 | [Adding sub-issues (GitHub Docs)](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues) | Crear y agregar sub-issues, `gh issue create --parent`, `--add-sub-issue`, límites de 100 por padre y 8 niveles | Sin fecha en la página | 2026-11-25 |
| 6 | [Managing issue types in an organization (GitHub Docs)](https://docs.github.com/en/issues/tracking-your-work-with-issues/configuring-issues/managing-issue-types-in-an-organization) | Tipos por defecto (task, bug, feature), límite de 25, asignación a issues | Sin fecha en la página | 2026-11-25 |
| 7 | [Best practices for projects (GitHub Docs)](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/best-practices-for-projects) | Dividir en sub-issues, dependencias "blocked by", labels y milestones, fuente única de datos en Projects | Sin fecha en la página | 2026-11-25 |
| 8 | [Assigning and completing issues with coding agent in GitHub Copilot (GitHub Blog)](https://github.blog/ai-and-ml/github-copilot/assigning-and-completing-issues-with-coding-agent-in-github-copilot/) | Asignación a Copilot (web, móvil, CLI), reacción 👀, PR que se actualiza, uso de contexto e imágenes, iteración por feedback en el PR | 2025-06-06 | 2026-11-25 |

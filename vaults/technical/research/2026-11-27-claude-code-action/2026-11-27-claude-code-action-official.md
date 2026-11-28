---
titulo: "claude-code-action: cómo funciona (documentación oficial)"
tipo: investigacion
area: CI
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[2026-11-27-ai-dogfooder-synthesis]]"
  - "[[0015-pr-review-and-spec-lifecycle]]"
  - "[[0016-ai-dogfooder]]"
  - "[[technical-pending]]"
---

# claude-code-action: cómo funciona

Es la GitHub Action oficial de Anthropic que corre **Claude Code dentro de un job de GitHub Actions**, en el runner del propio repo; solo las
llamadas al modelo salen hacia el proveedor elegido [1]. Tiene dos modos: **interactivo** (responde cuando alguien escribe `@claude` en un issue
o PR) y **automatización** (si el workflow le pasa un `prompt`, hace esa tarea y termina) [9]. Los workflows de este repo usan el segundo.

## Hallazgos

### Qué pasa en una corrida

- Es una Action compuesta: instala Bun, sus dependencias y corre su programa principal con las entradas como variables de entorno; Claude Code
  se instala solo (salvo que se indique un ejecutable propio). Al terminar borra la clave de firma si la hubo y revoca el token de la app [6][3].
- Antes de empezar comprueba **quién la disparó**: en eventos de issues, PR y comentarios exige permiso de escritura en el repo; `schedule`,
  `workflow_dispatch` y `repository_dispatch` no se revisan aparte (GitHub ya exige escritura para lanzarlos y el cron no tiene actor) [4][9].
- En los PR **restaura desde la rama base** la configuración de Claude (`.claude/`, `.mcp.json`, `CLAUDE.md`, `AGENTS.md`), para que un PR no pueda
  cambiar las reglas con las que se lo revisa [4].
- Modo de permisos por defecto: **auto**. Leer y editar en la carpeta no pide permiso; lo demás que no esté permitido lo decide una revisión de
  seguridad. La documentación aclara que es "una revisión, no un límite" [2][4].
- Si cambia código, commitea en una rama y deja un enlace para crear el PR: **no abre PR por su cuenta**. No puede hacer force push ni rebase,
  ni editar workflows [4][9].
- Al terminar restaura la configuración de git y del entorno del job [4].

### Entradas principales [6][2][3]

| Entrada | Qué hace |
| --- | --- |
| `prompt` | La tarea. Si está, corre en modo automatización |
| `claude_args` | Argumentos de Claude Code: `--model`, `--allowedTools`, `--disallowedTools`, `--max-turns`, `--mcp-config`, `--permission-mode`, `--json-schema` |
| `anthropic_api_key` | Clave de la API de Anthropic (secreto) |
| `claude_code_oauth_token` | Alternativa: token de una suscripción Pro o Max, generado con `claude setup-token` [8] |
| `github_token` | Solo si se usa una GitHub App propia; sin él, la Action obtiene un token de la app de Claude (requiere `id-token: write`) [2][9] |
| `settings` | Configuración de Claude Code (JSON o archivo): permisos, variables, hooks |
| `track_progress`, `use_sticky_comment` | Comentario de progreso con casillas; un solo comentario que se actualiza |
| `allow_fork_prs`, `restrict_untrusted_prs`, `allowed_bots`, `allowed_non_write_users` | Controles de seguridad (abajo) |

Las entradas viejas `model`, `allowed_tools`, `mcp_config`, `max_turns` y `direct_prompt` están **deprecadas**: todo va en `claude_args` [2][3].
Salidas: `conclusion`, `structured_output` (JSON si se usa `--json-schema`), `branch_name`, `session_id`, `execution_file` [6].

### Herramientas y modelo

- El modelo se elige con `--model <id>` dentro de `claude_args` [2][3]. Los ejemplos de la documentación usan Sonnet; no nombra un ID de Haiku.
- **Siempre incluye herramientas base**: leer, escribir y editar archivos, **comentar** y operaciones básicas de GitHub. `--allowedTools` agrega
  otras y `--disallowedTools` las bloquea [3]. Por eso limitar `--allowedTools` no le quita a Claude la posibilidad de comentar: lo que de verdad
  limita es el **permiso del token del job**.
- MCP: `--mcp-config` (o un `.mcp.json` en la raíz, que se detecta solo); cada herramienta MCP igual hay que permitirla [3][9].
- **Skills:** la documentación no dice si carga las skills de `.claude/skills/`. Sin confirmar.

### Autenticación y costo [8][7]

- Clave de API de Anthropic (uso de API, se cobra aparte), token OAuth de una suscripción Pro/Max, federación de identidad sin clave fija,
  AWS Bedrock, Google Vertex o Microsoft Foundry (estos tres con OIDC). La documentación no dice cómo se factura cada opción.
- Para controlar el costo: `--max-turns` y seguir el consumo de tokens [3][9].

### Seguridad [4]

- **PR desde forks:** por defecto se saltean, la corrida termina "bien" y sin salida (un check obligatorio podría pasar sin revisión).
- **Autores sin permiso de escritura:** `restrict_untrusted_prs` (activo por defecto) niega comandos que suelen ejecutar código del repo
  (npm, tests, shells). Es una lista, no un sandbox.
- **Bots:** no pueden dispararla salvo que se listen en `allowed_bots`.
- **Prompt injection:** quita comentarios HTML y caracteres invisibles, pero avisa que puede haber formas de evadirlo.
- El token de la app de Claude dura poco, sirve solo para este repo y se revoca al final.
- `show_full_output` puede exponer secretos en repos públicos.

### Ejemplos oficiales [5]

Revisión automática de PR (`pull_request` opened/synchronize, con comentarios en línea), revisión solo de ciertas rutas, revisión de quien
contribuye por primera vez, mantenimiento programado (`schedule` + `workflow_dispatch`), triage de issues y sincronización de documentación.

## Contradicciones o dudas

- **Nombres de rama:** la página de seguridad dice que con `prompt` commitea en `issue-N` o `pr-N`; las preguntas frecuentes hablan de una rama
  nueva con fecha y hora. Puede ser comportamiento viejo [4][9].
- **`label_trigger`:** el archivo de la Action dice que por defecto es `claude`; la tabla de uso dice que no tiene valor por defecto [6][2].

## Limitaciones

- No se leyeron: guía de migración, automatizaciones a medida, funciones experimentales, capacidades y límites, ni el ejemplo `claude.yml`.
- No se encontró: si carga skills del repo, el ID de Haiku en un ejemplo, cómo se factura la suscripción o los proveedores de nube,
  ni el paso a paso interno del programa principal.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [README](https://github.com/anthropics/claude-code-action) | Qué es, dónde corre, modos | sin fecha | 2026-11-27 |
| 2 | [docs/usage.md](https://github.com/anthropics/claude-code-action/blob/main/docs/usage.md) | Entradas, modo auto, deprecadas, `github_token` | sin fecha | 2026-11-27 |
| 3 | [docs/configuration.md](https://github.com/anthropics/claude-code-action/blob/main/docs/configuration.md) | `claude_args`, herramientas base, MCP, settings | sin fecha | 2026-11-27 |
| 4 | [docs/security.md](https://github.com/anthropics/claude-code-action/blob/main/docs/security.md) | Quién la dispara, forks, restauración de config, inyección, token | sin fecha | 2026-11-27 |
| 5 | [docs/solutions.md](https://github.com/anthropics/claude-code-action/blob/main/docs/solutions.md) | Workflows de ejemplo | sin fecha | 2026-11-27 |
| 6 | [action.yml](https://github.com/anthropics/claude-code-action/blob/main/action.yml) | Pasos compuestos, entradas con sus valores por defecto, salidas | sin fecha | 2026-11-27 |
| 7 | [docs/cloud-providers.md](https://github.com/anthropics/claude-code-action/blob/main/docs/cloud-providers.md) | Bedrock, Vertex, Foundry con OIDC | sin fecha | 2026-11-27 |
| 8 | [docs/setup.md](https://github.com/anthropics/claude-code-action/blob/main/docs/setup.md) | Clave de API, token OAuth, federación | sin fecha | 2026-11-27 |
| 9 | [docs/faq.md](https://github.com/anthropics/claude-code-action/blob/main/docs/faq.md) | Detección de modo, comentarios, ramas, permisos | sin fecha | 2026-11-27 |

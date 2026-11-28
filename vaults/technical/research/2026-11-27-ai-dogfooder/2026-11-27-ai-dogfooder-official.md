---
titulo: "AI dogfooder: fuentes oficiales"
tipo: investigacion
area: testing y CI
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-27-ai-dogfooder-synthesis]]"
---

# AI dogfooder: fuentes oficiales

Playwright tiene dos caminos para un agente que maneja un navegador: el **CLI** (`@playwright/cli`, pensado para agentes de código como Claude Code) y el **MCP** (`@playwright/mcp`, con esquemas de herramientas en contexto). Microsoft recomienda el CLI para agentes de código por menor costo de tokens y skills cargadas bajo demanda. Para Vercel, el acceso a previews protegidos se hace con el header `x-vercel-protection-bypass` y el secreto `VERCEL_AUTOMATION_BYPASS_SECRET`.

## Hallazgos

- Playwright CLI: paquete `@playwright/cli`, requiere Node.js 20 o superior. Instalación global con `npm install -g @playwright/cli@latest`. No se indica número de versión concreto en la página oficial. [1]
- Skills del CLI: `playwright-cli install --skills` instala en `.claude/skills/playwright-cli` (equivale a `--skills=claude`). Con `-g` se instala en `~/.claude/skills` para todos los proyectos. `-g` requiere `--skills` y no inicializa el workspace. [1]
- Inicialización: `playwright-cli install` crea `.playwright/`, la agrega a `.gitignore` y descarga el navegador si falta. `playwright-cli install-browser` instala los navegadores que pide la versión; el CLI también descarga el navegador en el primer uso. [1]
- Modo de navegador: el CLI corre headless por defecto; MCP corre headed por defecto. [2][3]
- Playwright MCP: paquete `@playwright/mcp`, en ejemplos `@playwright/mcp@latest`. Opciones: `--headless` (`PLAYWRIGHT_MCP_HEADLESS`), `--isolated` (`PLAYWRIGHT_MCP_ISOLATED`, perfil en memoria), `--output-dir` (`PLAYWRIGHT_MCP_OUTPUT_DIR`), `--viewport-size` p. ej. `1280x720` (`PLAYWRIGHT_MCP_VIEWPORT_SIZE`), `--browser` con `chrome` como valor por defecto (`PLAYWRIGHT_MCP_BROWSER`; también `firefox`, `webkit`, `msedge`). [3]
- Precedencia de configuración en MCP: archivo de config, variables de entorno y luego argumentos de línea de comandos (el de mayor prioridad). [2]
- CLI vs MCP según Microsoft: MCP sirve para "bucles agénticos especializados y automatización exploratoria"; el CLI para "agentes de código (Claude Code, Copilot) con codebases grandes". El MCP tiene mayor costo de tokens porque los esquemas y snapshots quedan en contexto; el CLI usa salida concisa. MCP mantiene por defecto sesiones persistentes (login y cookies); la página no dice lo mismo del CLI. [2][3]
- Vercel Protection Bypass for Automation: disponible en todos los planes. Bypasea Password Protection, Vercel Authentication y Trusted IPs, y no bypasea bloqueos activos por DDoS ni rate limits durante ataques. [4]
- Vercel, uso del secreto: header `x-vercel-protection-bypass: <secreto>` (recomendado). Como query parameter `?x-vercel-protection-bypass=<secreto>` para herramientas sin headers (webhooks). Para navegador: `x-vercel-set-bypass-cookie: true` (o `samesitenone` si se usa en iframe). [4]
- Vercel, variable de entorno: Vercel define `VERCEL_AUTOMATION_BYPASS_SECRET` en los deployments; pueden existir varios secretos por proyecto. Regenerar o borrar el secreto invalida deployments anteriores, y hay que redeployar al cambiarlo. Permisos para crearlo: miembro del equipo con rol member o Project Administrator. [4]
- Vercel, ejemplo oficial para Playwright: `extraHTTPHeaders` en `playwright.config.ts` con `x-vercel-protection-bypass` tomado de `process.env.VERCEL_AUTOMATION_BYPASS_SECRET`, y `x-vercel-set-bypass-cookie: 'true'`. [4]
- `deployment_status` de GitHub: el evento describe "actividad relacionada con estados de deployment". Su payload incluye `deployment` y `deployment_status` (obligatorios) y `check_run`, `workflow`, `workflow_run` (pueden ser null). Tipo de acción documentada: `created`. No se verificó en la página oficial si `deployment_status.environment_url` o `target_url` están presentes en el payload. [5]
- `deployment_status` no dispara webhook para estados inactivos. [5]

- `claude-code-action`: el modelo se elige con `--model` dentro de `claude_args` (el input `model` está deprecado). Herramientas con `--allowedTools` (y `--disallowedTools`) en `claude_args`; el input `allowed_tools` está deprecado. MCP con `--mcp-config` (JSON inline o archivo), y las herramientas MCP deben permitirse con `--allowedTools`. Un `.mcp.json` en la raíz se detecta, pero sus herramientas igual necesitan `--allowedTools`. [6]
- `claude-code-action`, permisos: en PRs de autores sin permiso de escritura, comandos como `npm` se niegan aunque se permitan. Para leer CI hacen falta `actions: read` en `permissions` y `additional_permissions: | actions: read`. [6]
- `gh issue create`: `-t/--title`, `-b/--body`, `-F/--body-file` (usa `-` para stdin), `-l/--label` (varios, o lista separada por comas), `-a/--assignee` (login o `@me`). [7]
- `gh issue list`: `-S/--search` acepta la sintaxis avanzada de búsqueda de GitHub (p. ej. `"error no:assignee sort:created-asc"`); `-l/--label`, `-a/--assignee`, `-s/--state` (`open` por defecto; `closed`, `all`). [8]

## Contradicciones o dudas

- Versión de Node: una versión anterior del README del CLI decía Node 18 o superior; la documentación actual dice Node 20 o superior. Se toma 20 como requisito. (Fuente de la versión anterior solo vista en resultados de búsqueda, no abierta.)
- El flag de Playwright MCP `--headless` está documentado como "headed por defecto". Coincide con la página de opciones. No hay contradicción en fuentes abiertas.

## Limitaciones

- **Playwright CLI, instalación de skills, comandos y CI: sin confirmar.** La página oficial de skills (`playwright.dev/agent-cli/skills`) solo dice que `install --skills` copia el skill a `.claude/skills/playwright-cli` (o `.agents/skills`, o global con `-g`), y que el `SKILL.md` tiene la lista de comandos. La página no enumera `open`, `snapshot`, `click`, `fill`, `screenshot`, sesiones ni modo headless, y no dice cómo se elige el navegador ni cómo corre en CI. Para los comandos conviene usar `playwright-cli --help` o el `SKILL.md` instalado; para CI, verificar en la documentación de instalación de navegadores en CI.
- **claude-code-action, modelo: sin confirmar Haiku.** `docs/configuration.md` muestra `--model` dentro de `claude_args` (con un ejemplo de Sonnet). No nombra Haiku ni un ID de Haiku; el input `model` está marcado como deprecado. Falta confirmar el ID exacto de Haiku en la documentación de modelos de Anthropic.
- **claude-code-action, herramientas, MCP y skills: confirmado con limitaciones.** `--allowedTools` y `--disallowedTools` van dentro de `claude_args`; el input separado `allowed_tools` está deprecado. MCP se configura con `--mcp-config` (JSON inline o ruta) y cada herramienta MCP debe permitirse con `--allowedTools`. La página no menciona skills.
- **claude-code-action, permisos: parcial.** La documentación indica que en PRs de autores sin permiso de escritura, comandos como `npm` se niegan aunque se permitan. Para leer CI hace falta `actions: read` en `permissions` y `additional_permissions: | actions: read`. No se confirmó quién puede disparar el action (eso está en `docs/security.md`, no abierto).
- **`deployment_status` y URL del preview: no confirmado.** La documentación de webhooks no documenta `environment_url` ni `target_url` en los objetos `deployment` o `deployment_status`; `target_url` aparece solo en el evento `status`. La documentación de Vercel sobre bypass no menciona el evento `deployment_status` ni cómo obtener la URL del preview. Por eso la URL del preview debe obtenerse por otra vía (por ejemplo, la API de Vercel o el propio deployment).
- Playwright CLI: no hay número de versión concreto en la página oficial; se toma `@latest`.
- **Mirror de terceros no usado como fuente.** Un artículo de Zenn y un índice de docsearch se vieron en búsqueda pero no se abrieron; no se usan como respaldo.
- **Guía de Vercel con deployment_status**: la fuente que lo describe es de terceros (TestMuAI). No es documentación oficial de Vercel; no se usa como hallazgo.
- Playwright CLI: no hay número de versión concreto en la página oficial; se toma `@latest`.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Playwright CLI: installation](https://playwright.dev/agent-cli/installation) | Paquete, Node 20, instalación de skills (`--skills`, `-g`, rutas), install-browser, descarga en primer uso | 2026-11 (sin fecha en página) | 2026-11-27 |
| 2 | [Playwright CLI vs MCP (introducción MCP)](https://playwright.dev/mcp/introduction) | Recomendación CLI para agentes de código vs MCP exploratorio; costo de tokens; headed/headless por defecto; sesiones persistentes; paquete `@playwright/mcp` | sin fecha en página | 2026-11-27 |
| 3 | [Playwright MCP: opciones](https://playwright.dev/mcp/configuration/options) | Flags y variables de entorno de `--headless`, `--isolated`, `--output-dir`, `--viewport-size`, `--browser` | sin fecha en página | 2026-11-27 |
| 4 | [Vercel: Protection Bypass for Automation](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation) | Header y query parameter, cookie de bypass, `VERCEL_AUTOMATION_BYPASS_SECRET`, alcance del bypass, ejemplo Playwright, permisos | 2026-09-16 (última actualización de la página) | 2026-11-27 |
| 5 | [GitHub Docs: deployment_status](https://docs.github.com/en/webhooks/webhook-events-and-payloads#deployment_status) | Descripción del evento, payload (`deployment`, `deployment_status`), acción `created`, no dispara en estados inactivos; sin `environment_url` ni `target_url` documentados para estos objetos | sin fecha en página | 2026-11-27 |
| 6 | [anthropics/claude-code-action: docs/configuration.md](https://github.com/anthropics/claude-code-action/blob/main/docs/configuration.md) | `--model` en `claude_args`, `--allowedTools`, `--mcp-config`, deprecación de `allowed_tools`, restricciones de PRs de terceros, `actions: read` | sin fecha en página | 2026-11-27 |
| 7 | [gh issue create (manual oficial)](https://cli.github.com/manual/gh_issue_create) | Flags `-t`, `-b`, `-F`, `-l`, `-a`, ejemplos | sin fecha en página | 2026-11-27 |
| 8 | [gh issue list (manual oficial)](https://cli.github.com/manual/gh_issue_list) | Flags `-S/--search`, `-l`, `-a`, `-s`, ejemplos de búsqueda | sin fecha en página | 2026-11-27 |
| 9 | [Playwright CLI: skills](https://playwright.dev/agent-cli/skills) | Qué instala `install --skills` y rutas (sin lista de comandos ni datos de CI) | sin fecha en página | 2026-11-27 |

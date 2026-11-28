---
titulo: "AI dogfooder: síntesis"
tipo: investigacion
area: testing y CI
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[2026-11-27-ai-dogfooder-official]]"
  - "[[2026-11-27-ai-dogfooder-data]]"
  - "[[2026-11-27-ai-dogfooder-practice]]"
  - "[[strategy]]"
  - "[[0014-tdd-separate-test-author]]"
---

# AI dogfooder: síntesis

Un agente que usa la web con un navegador real **sirve para explorar**: encuentra fricción de UX, estados vacíos y cosas que nadie pensó.
**No reemplaza a los tests deterministas** ni conviene como check que bloquee: sus corridas no se repiten igual y reporta muchos falsos
positivos (85 % en el único caso de estudio abierto). Haiku 5.5 lo hace barato: unos centavos de dólar por corrida, según una estimación con
supuestos. Playwright CLI (con su skill) y Playwright MCP gastan parecido; el CLI es el que Microsoft recomienda para agentes de código, y
MCP fue más confiable en la prueba de Slack. Lo que más cuida el diseño: confirmar cada hallazgo antes de crear un issue, no duplicar,
y que el agente que lee la página no pueda escribir afuera.

Notas: [[2026-11-27-ai-dogfooder-official]] · [[2026-11-27-ai-dogfooder-data]] · [[2026-11-27-ai-dogfooder-practice]]

## En qué coinciden las fuentes

- **Capa de exploración, no base de CI.** Slack: "los tests aseguran recorridos, los agentes verifican objetivos"; tests deterministas como base
  y agentes encima para explorar, depurar y reproducir bugs de producción. El desarrollador que corre un agente cada 3 horas lo usa igual:
  encuentra problemas y los reporta, pero la señal confiable son los tests.
- **Falsos positivos y falsos "arreglados" altos.** WebProber: 85 % de los bugs reportados eran falsos, la mayoría por la capa de
  automatización del navegador. El desarrollador: el agente dio por resuelto algo que no lo estaba ~30 % de las veces.
  La confianza del agente no es señal; hace falta otra confirmación.
- **Poca repetibilidad.** Solo ~20 % de las corridas de Slack repitió la misma secuencia: sirve para explorar, no para comparar corridas.
- **Prompt injection desde la página:** comentarios HTML, texto oculto con CSS y texto común con instrucciones. Se mitiga quitando al agente
  la capacidad de comunicarse hacia afuera (la "trifecta letal": datos privados + contenido no confiable + salida al exterior).
- **Herramientas confirmadas:** `@playwright/cli` (Node 20+) instala su skill con `playwright-cli install --skills` en
  `.claude/skills/playwright-cli` y corre sin ventana por defecto. En `claude-code-action`, el modelo va con `--model` y las herramientas
  con `--allowedTools`, los dos en `claude_args`. `gh issue create/list` alcanza para crear y buscar issues.
- **Previews de Vercel protegidos:** se entra con `VERCEL_AUTOMATION_BYPASS_SECRET` (header `x-vercel-protection-bypass`), en todos los planes.

## En qué se contradicen

- **CLI o MCP.** Microsoft recomienda el CLI para agentes de código por menos tokens; Checkly midió casi lo mismo (MCP 48–50k, CLI 45–48k,
  una tarea); Slack encontró MCP más confiable (0–12 % de fallas contra 12–20 % del CLI) y con menos turnos. Miden cosas distintas.
  Una medición vieja (114k contra 27k) no se pudo abrir.

## Qué falta

- Estudios de falsos positivos en webs **de producción** (WebProber son 120 sitios académicos, una corrida por sitio).
- Un método comprobado para **no duplicar issues**: ninguna fuente abierta lo describe.
- **URL del preview desde GitHub:** la documentación del evento `deployment_status` no trae la URL; habría que pedirla a la API de Vercel.
- Si `claude-code-action` carga las **skills** del repo (su documentación no las menciona) y el ID de Haiku dentro de la Action.
- **Costo real por corrida:** no hay datos publicados de pasos ni tokens por sesión; hay que medirlo en el proyecto.

## Fuentes

| # | Fuente | Qué respalda | Nota |
| --- | --- | --- | --- |
| 1 | [Playwright CLI: installation](https://playwright.dev/agent-cli/installation) | Paquete, Node 20, `install --skills`, navegadores | official |
| 2 | [Playwright CLI: skills](https://playwright.dev/agent-cli/skills) | Qué instala la skill y dónde | official |
| 3 | [Playwright CLI: introducción](https://playwright.dev/agent-cli/introduction) | Comparación cualitativa de tokens con MCP | data |
| 4 | [Playwright MCP: introducción](https://playwright.dev/mcp/introduction) | Cuándo usar CLI o MCP, sesiones, headed por defecto | official |
| 5 | [Playwright MCP: opciones](https://playwright.dev/mcp/configuration/options) | `--headless`, `--isolated`, `--output-dir`, `--viewport-size` | official |
| 6 | [claude-code-action: configuration](https://github.com/anthropics/claude-code-action/blob/main/docs/configuration.md) | `--model`, `--allowedTools`, `--mcp-config`, permisos | official |
| 7 | [Vercel: Protection Bypass for Automation](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation) | Secreto y header para previews protegidos | official |
| 8 | [GitHub: deployment_status](https://docs.github.com/en/webhooks/webhook-events-and-payloads#deployment_status) | Payload del evento (sin URL documentada) | official |
| 9 | [gh issue create](https://cli.github.com/manual/gh_issue_create) · [gh issue list](https://cli.github.com/manual/gh_issue_list) | Crear y buscar issues | official |
| 10 | [Claude: precios](https://platform.claude.com/docs/en/about-claude/pricing) | Haiku 5.5: USD 0,10 / 0,50 por millón (hasta 100k), caché, tokenizer, overhead del navegador | data |
| 11 | [GitHub Actions: cómo se mide](https://docs.github.com/en/billing/concepts/product-billing/github-actions) · [precios de runners](https://docs.github.com/en/billing/reference/actions-runner-pricing) | Cómputo incluido por plan; Linux 2 núcleos USD 0,006/min | data |
| 12 | [WebArena (arXiv 2307.13854)](https://arxiv.org/abs/2307.13854) | 14,41 % de éxito del agente contra 78,24 % humano | data |
| 13 | [WebProber (arXiv 2509.05197)](https://arxiv.org/html/2509.05197) | 85 % de falsos positivos; 19 de 32 bugs encontrados | data |
| 14 | [Slack Engineering: agentic testing](https://slack.engineering/agentic-testing-where-agents-fit-in-the-e2e-testing-stack/) | Agentes como capa de exploración; repetibilidad; MCP vs CLI en la práctica | practice |
| 15 | [Checkly: MCP vs CLI](https://www.checklyhq.com/blog/mcp-vs-cli-token-efficiency/) | Tokens parecidos entre MCP y CLI | data, practice |
| 16 | [DEV: agente que prueba mi producto cada 3 horas](https://dev.to/toshipon/i-have-an-ai-agent-that-tests-my-own-product-every-3-hours-916) | Dogfooding periódico, ~30 % de falsos "arreglados" | practice |
| 17 | [Promptfoo: prompt injection en agentes web](https://www.promptfoo.dev/blog/indirect-prompt-injection-web-agents/) | Vías de inyección y la "trifecta letal" | practice |

## Propuestas para la base (sin aplicar hasta que la persona apruebe)

1. **ADR del dogfooder:** capa de exploración que comenta y avisa, **nunca un check obligatorio**; los tests deterministas siguen siendo la base.
2. **Playwright CLI con su skill** (lo que pidió la persona y recomienda Microsoft para agentes de código), con la skill instalada y commiteada
   en `.claude/skills/playwright-cli`, versión fija. Si en la práctica falla mucho (como en Slack), probar MCP.
3. **Confirmar antes de crear un issue en producción:** un hallazgo `critical` o `high` se crea como issue solo si una **segunda corrida
   independiente** lo reproduce. Lo demás va a un resumen.
4. **No duplicar:** cada hallazgo lleva una huella (página + tipo de problema); antes de crear, se busca un issue abierto con esa huella
   y, si existe, se le agrega un comentario.
5. **Romper la trifecta:** el agente que navega no tiene token de GitHub ni secretos; solo escribe un informe. Comentar y crear issues lo hace
   un paso aparte que no lee la página.
6. **Modo PR sin depender de la URL de Vercel:** levantar la web en el propio CI (build + servidor local) y probar ahí; evita el secreto de bypass
   y la API de Vercel.
7. **Medir el costo:** registrar tokens y minutos por corrida en el informe.

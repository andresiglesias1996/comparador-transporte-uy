---
name: dogfood
description: Prueba la web como una persona que entra por primera vez, con un agente Haiku que maneja un navegador real (Playwright CLI); se pone un objetivo propio o persigue una intención que le pases, en celular y escritorio, y reporta lo que la traba. Corre en local (resultado en el chat), en el CI de cada PR (comentario en el PR) y en producción (issue de prioridad alta, solo si se confirma). Usala cuando la persona pida probar la web como usuario, hacer dogfooding o revisar el sitio publicado.
---

# Dogfooding: un usuario nuevo prueba la web

Un trabajo con **Haiku** entra a la web como **una persona que nunca la vio**, con un navegador real (Playwright CLI), y anota lo que
la traba, confunde o muestra mal (ADR 0016). Sigue [worker.md](worker.md) y deja un informe JSON.
Por defecto se pone un objetivo propio; **si le pasás una intención** ("quiero saber si me conviene la bici eléctrica para ir a la facultad"),
la persigue. Al final hace una pasada corta de explorador.

Complementa a los tests, no los reemplaza: los tests comprueban lo que define la SPEC, siempre igual; el dogfooder encuentra lo que nadie
pensó, pero se equivoca seguido ([[2026-11-27-ai-dogfooder-synthesis]]). Por eso **nunca bloquea un PR**.

| Modo | Dónde corre | Contra qué | Qué pasa con lo que encuentra |
| --- | --- | --- | --- |
| `local` | Tu sesión (esta skill) | La web local u otra URL que indique la persona | Se lo mostrás en el chat |
| `pr` | Action `dogfood` en cada PR | La web levantada dentro del CI | Un comentario en el PR, que se actualiza en cada push |
| `prod` | Action `dogfood` todos los días y a mano | La web publicada (variable `PROD_URL`) | Una segunda corrida confirma los `critical` y `high`; los confirmados son issues con `priority:high` asignados a la persona; el resto va a un issue de resumen |

## Requisitos

- **Playwright CLI** con su skill: `npm install -g @playwright/cli@<versión>` (Node 20 o más nuevo) y, una vez por repo,
  `playwright-cli install --skills`, que deja la skill en `.claude/skills/playwright-cli/` (se commitea).
  La versión fija está en `testing.config.json` → `dogfood.playwright_cli`.
- Que exista la web (`apps/web`). Si todavía no existe, no hay nada que probar: decíselo a la persona.

## Correrlo en local

1. **URL:** si la persona no dio una, levantá la web con el comando de `testing.config.json` → `dogfood.servidor` (en segundo plano) y
   usá `dogfood.url`.
2. **Lanzá el trabajo:** una llamada al tool Agent con `subagent_type: "general-purpose"`, `model: "haiku"` y `run_in_background: true`.
   Prompt: "Leé `.claude/skills/dogfood/worker.md` y seguilo. Modo: local. URL: <url>. Informe: `dogfood-report.json`."
   Si la persona dio una intención, agregá "Intención: <texto>".
3. **Cuando vuelve:** leé el informe y contale a la persona su primera impresión, si logró el objetivo y los hallazgos por severidad,
   con sus pasos. Antes de dar por seguro un `critical` o `high`, reproducilo vos una vez con `playwright-cli`.
4. **Issues:** en local no se crean solos. Si la persona quiere, proponé uno por hallazgo (`type:bug`, `source:dogfood` y la prioridad que ella
   diga) y crealos solo con su OK.
5. Borrá `dogfood-report.json` y `dogfood-output/` al terminar: no se commitean.

## En el CI

La Action `dogfood` (`.github/workflows/dogfood.yml`) hace lo mismo sin la persona, en dos jobs. Haiku navega en uno cuyo token solo puede
leer el repo y escribe el informe. Comentar en el PR y crear issues lo hace el otro job, que no lee la página (así un texto malicioso en la web no
puede usar al agente). Para correrlo a mano con una intención: Actions → dogfood → Run workflow, con URL, modo e intención.

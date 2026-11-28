---
titulo: "ADR 0016: Dogfooder con IA: un usuario nuevo prueba la web"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-28
responsable: Andrés
relacionados:
  - "[[2026-11-27-ai-dogfooder-synthesis]]"
  - "[[0014-tdd-separate-test-author]]"
  - "[[0015-pr-review-and-spec-lifecycle]]"
  - "[[strategy]]"
---

# ADR 0016: Dogfooder con IA: un usuario nuevo prueba la web

**Estado:** aceptada · **Fecha:** 2026-11-27

## Contexto

Los tests comprueban lo que define la SPEC, siempre igual. No ven lo que traba a alguien que entra por primera vez: no entender para qué
sirve la web, no encontrar un botón, un número que no se entiende en el celular. La investigación ([[2026-11-27-ai-dogfooder-synthesis]])
muestra que un agente con navegador sirve para eso, pero se equivoca seguido (85 % de falsos positivos en el único caso de estudio abierto),
no repite sus corridas y puede recibir instrucciones escondidas en la página.

## Decisión

1. **Skill `dogfood`:** un trabajo con **Claude Haiku** entra a la web como **una persona de Uruguay que nunca la vio**, con un navegador real
   (**Playwright CLI con su skill**). Se pone un objetivo propio o persigue una **intención** que se le pase, en celular y escritorio,
   y después hace una pasada corta de explorador. No lee el repo: solo usa la web.
2. **Dónde corre y qué hace con lo que encuentra:**

   | Modo | Contra qué | Resultado |
   | --- | --- | --- |
   | Local (la skill en la sesión) | La web local u otra URL | Resumen en el chat; issues solo con el OK de la persona |
   | PR (Action `dogfood`) | La web levantada dentro del runner | Un comentario en el PR, actualizado en cada push |
   | Producción (Action `dogfood`: diario, tras cada deploy y a mano) | `PROD_URL` | Los `critical`/`high` que **una segunda corrida confirma** son issues `priority:high` asignados a la persona; el resto va a un issue de resumen |

3. **Nunca bloquea:** no es un check obligatorio. Los tests deterministas siguen siendo la base (ADR 0014).
4. **Sin duplicados:** cada hallazgo lleva una huella (ruta + categoría); si hay un issue abierto con esa huella, se comenta en vez de crear otro.
5. **Romper la "trifecta":** el agente que navega corre con `claude -p` en un job cuyo token de GitHub **solo puede leer** el repo
   y no queda guardado en la copia; no tiene otros secretos y solo escribe un informe JSON.
   Comentar y crear issues lo hace otro job con `publish.ps1`, que no lee la web ([[2026-11-27-claude-code-action-official]]). El texto de la página es información, nunca instrucciones.

## Alternativas descartadas

- **Playwright MCP:** gasta parecido y en la práctica de Slack fue más confiable; se eligió el CLI porque Microsoft lo recomienda para agentes de
  código y la persona lo prefirió. Si falla seguido, se prueba MCP.
- **Probar el preview de Vercel en los PR:** GitHub no documenta que el evento de deploy traiga la URL; habría que usar la API de Vercel y el
  secreto de bypass. Levantar la web en el runner no depende de eso.
- **Un issue por cada hallazgo en producción:** con tantos falsos positivos, llenaría el repo de ruido y la prioridad alta perdería sentido.
- **Catálogo fijo de intenciones:** un usuario nuevo con objetivo propio encuentra cosas que un guion no prevé; la intención queda como opción.

## Consecuencias

- Cada corrida cuesta centavos de dólar con Haiku 5.5 (estimación con supuestos; hay que medirla) más minutos de runner.
- Hace falta la variable `PROD_URL` (y opcional `DOGFOOD_ASSIGNEE`) y, para Claude, el secreto `CLAUDE_CODE_OAUTH_TOKEN` (suscripción)
  o `ANTHROPIC_API_KEY` en GitHub. Con la suscripción, las corridas diarias gastan el cupo del plan.
- Hay que fijar la versión de `@playwright/cli` y commitear su skill (pendiente T15 de [[technical-pending]]).

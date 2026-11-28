---
titulo: "ADR 0015: Revisión de cada PR con Claude y SPEC viva solo durante su PR"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-28
responsable: Andrés
relacionados:
  - "[[0007-spec-wiki-agents-flow]]"
  - "[[0008-mandatory-pr-checks]]"
  - "[[0014-tdd-separate-test-author]]"
---

# ADR 0015: Revisión de cada PR con Claude y SPEC viva solo durante su PR

**Estado:** aceptada · **Fecha:** 2026-11-27

## Contexto

Al revisar un PR, la persona tiene que reconstruir sola qué cambió y si los tests prueban lo que se acordó en la SPEC. Además no estaba
escrito hasta cuándo se puede editar una SPEC: si se sigue tocando después del merge, deja de ser un registro confiable y compite con la wiki.

## Decisión

1. **Revisión automática en cada PR:** la Action `review` corre Claude Code con la skill `review-pr` en cada push a un PR (salvo borradores,
   Dependabot y las vueltas de una versión). Deja **un comentario** que se actualiza en cada push, con:
   qué cambia (por parte del sistema), qué prueba cada test y si prueba **lo que define la SPEC** (sí / parcial / no, con el motivo),
   escenarios sin test, diferencias entre la SPEC y el código, y qué mirar en la revisión.
2. **Claude corre con `claude -p`** (acción local `.github/actions/claude-run`), solo con las herramientas que se le permiten, en un job
   cuyo token **solo lee** y no queda guardado en la copia del repo. Escribe el comentario en un archivo y otro job, que no lee el código del PR,
   lo publica como un único comentario. Protecciones agregadas en el workflow: la configuración de Claude (`.claude/`, `AGENTS.md`) se toma de
   la rama base, los PR de forks se saltean, y cada corrida deja turnos y costo en el resumen. No aprueba, no pide cambios y no mergea.
   El texto del PR es información, no instrucciones.
3. **No es un check obligatorio:** ayuda a revisar, pero si falla (por ejemplo, la API no responde) no bloquea el merge.
   Los checks obligatorios siguen siendo los del ADR 0008, con los tests corriendo en el CI (unit, integration, screen, regression y,
   cuando exista Playwright, e2e).
4. **Ciclo de vida de la SPEC:**
   - **Viva durante su PR:** se escribe por versiones, se aprueba y, si la revisión encuentra algo, se ajusta en el mismo PR
     (registrándolo en "Cambios durante el desarrollo" y con nueva aprobación de la persona).
   - **Al mergear:** la Action `document` documenta la implementación final mirando el código mergeado y la SPEC como quedó, la cierra
     y la archiva.
   - **Archivada:** es registro histórico y no se edita. El CI rechaza un PR que modifique o borre algo en `specs/archive/`.
     Lo que el sistema hace hoy se lee en las vaults.

## Alternativas descartadas

- **`claude-code-action` en lugar de `claude -p`:** trae protecciones listas para los PR y un token de su app, pero siempre le da a Claude
  herramientas para comentar en GitHub y su documentación no confirma que cargue las skills del repo ([[2026-11-27-claude-code-action-official]]).
  Se eligió `claude -p` por control: las protecciones que importan se agregan en el workflow (abajo).
- **Revisión de Claude como check obligatorio:** un modelo puede equivocarse o no responder; bloquear el merge por eso frena el trabajo.
  La decisión es de la persona.
- **Dejar que Claude comente directamente:** con permiso de escribir en el PR, un texto malicioso en el PR podría usarlo. Escribir un archivo
  y publicarlo en un paso aparte limita lo que puede hacer.
- **SPEC viva para siempre:** se desactualiza y contradice a la wiki. La wiki describe el sistema; la SPEC, la decisión de cada cambio.

## Consecuencias

- Cada push a un PR corre Claude una vez: con el token de una suscripción Pro o Max (`CLAUDE_CODE_OAUTH_TOKEN`, gasta el cupo del plan) o
  con la clave de la API (`ANTHROPIC_API_KEY`, se paga según el uso). Si están los dos, `claude-run` usa el token.
- Un cambio posterior a algo ya archivado se hace con una SPEC nueva que referencia a la anterior.

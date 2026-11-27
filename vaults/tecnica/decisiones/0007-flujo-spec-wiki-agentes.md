---
titulo: "ADR 0007: Flujo issue → SPEC → desarrollo → wiki con skills, agentes y una Action"
tipo: decision
area: proyecto
tags: [tecnica, decision]
actualizado: 2026-11-25
responsable: Andrés
relacionados:
  - "[[roles]]"
  - "[[0006-issues-para-agentes]]"
  - "[[0002-vaults-obsidian-y-skill-busqueda]]"
---

# ADR 0007: Flujo issue → SPEC → desarrollo → wiki

**Estado:** aceptada · **Fecha:** 2026-11-25 · Reemplaza el flujo del punto 4 de [[0006-issues-para-agentes]].

## Contexto

Los agentes van a desarrollar buena parte del proyecto. Sin un flujo claro, el conocimiento que genera cada cambio se pierde,
o la wiki termina describiendo lo planificado en vez de lo construido.

## Decisión

Desarrollo guiado por especificaciones (SDD) en tres fases, con aprobación humana entre fases.
**Las skills son la entrada a cada fase**; el chat principal lanza agentes en segundo plano para el trabajo autónomo,
y la documentación la dispara GitHub al mergear.

| Etapa | Qué pasa | Dónde |
| --- | --- | --- |
| 1. Solicitud | Se crea el issue, aunque sea una idea incompleta (`estado:inicial`) | GitHub Issues |
| 2. Análisis | Skill `especificar` en el chat principal: contexto, preguntas y decisiones como comentarios | Issue |
| 3. Especificación | La SPEC, con su **plan de pruebas** (escenarios `E-n` por cada criterio), se vincula al issue (`estado:preparado`) | `specs/active/` |
| 4. Aprobación | **La persona** aprueba la SPEC (`spec.ps1 … aprobada -Por`) y pone `estado:aprobado` | SPEC + issue |
| 5. Desarrollo | Skill `desarrollar`: el agente `desarrollador` trabaja en segundo plano en un worktree; PR con `SPEC-NNN` y `Refs #N` | Rama `spec/…` |
| 6. Validación | Skill `validar-tests` (no el desarrollador): trazabilidad, aserciones, oráculos y ejecución → `aprobado` / `rechazado` / `requiere-revision`; CI; **la persona** decide lo que requiere revisión, revisa y mergea | PR + `specs/validaciones/` |
| 7. Documentación | La Action `documentar` corre la skill `documentar-cambios`: vaults actualizadas, SPEC archivada, PR de docs con `Closes #N` | Rama `docs/…` |
| 8. Cierre | **La persona** mergea el PR de docs y el issue se cierra solo | GitHub |

Por qué cada pieza es lo que es:

- **Planificación como skill en el chat principal:** necesita conversar con la persona; un agente trabaja solo y no puede preguntar a mitad de camino.
- **Desarrollo como agente en segundo plano:** es trabajo autónomo; el agente tiene permisos acotados y su propia copia del repo.
- **Documentación como GitHub Action:** se dispara al mergear sin que nadie lo pida, y documenta el código mergeado, no la SPEC.

**Trazabilidad obligatoria:** al cerrar, cada issue queda relacionado con su SPEC, PR de implementación, PR de documentación, tests,
ADR y páginas de la wiki modificadas, en un comentario `## Trazabilidad` del issue y en la sección "Cierre" de la SPEC archivada.
Lo que no corresponde se marca "No aplica"; `spec.ps1 archivar` rechaza una tabla incompleta.

Separación sin duplicar: la **SPEC** es el registro de lo que se acordó construir (`specs/active/` → `specs/archive/`);
la **wiki** describe el estado actual del sistema.

## Consecuencias

- Cada funcionalidad nueva deja la wiki al día; un agente futuro entiende las decisiones sin reconstruir la historia.
- Más pasos por cambio; para arreglos triviales se puede saltear la SPEC (la Action documenta igual a partir del diff).
- La Action necesita el secreto `ANTHROPIC_API_KEY` y consume minutos de Actions y tokens por cada merge.
- `spec.ps1` no puede saber si quien aprueba es una persona: la regla vive en las skills y en la revisión de los PR.

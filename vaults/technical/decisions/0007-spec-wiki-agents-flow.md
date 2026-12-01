---
titulo: "ADR 0007: Flujo issue → SPEC → desarrollo → wiki con skills, agentes y una Action"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-12-01
responsable: Andrés
relacionados:
  - "[[0006-issues-for-agents]]"
  - "[[0002-obsidian-vaults-and-search-skill]]"
---

# ADR 0007: Flujo issue → SPEC → desarrollo → wiki

**Estado:** aceptada · **Fecha:** 2026-11-25 · Reemplaza el flujo del punto 4 de [[0006-issues-for-agents]].

## Contexto

Los agentes van a desarrollar buena parte del proyecto. Sin un flujo claro, el conocimiento que genera cada cambio se pierde,
o la wiki termina describiendo lo planificado en vez de lo construido.

## Decisión

Desarrollo guiado por especificaciones (SDD) en tres fases, con aprobación humana entre fases.
**Las skills son la entrada a cada fase**; el chat principal lanza agentes en segundo plano para el trabajo autónomo,
y la documentación la dispara GitHub al mergear.

| Etapa | Qué pasa | Dónde |
| --- | --- | --- |
| 1. Solicitud | Se crea el issue, aunque sea una idea incompleta (`status:new`) | GitHub Issues |
| 2. Análisis | Skill `specify` en el chat principal: contexto, preguntas y decisiones como comentarios | Issue |
| 3. Especificación | La SPEC se escribe con la persona por versiones. Si toca la web, skill `design-screens` a partir de la versión 1: brief fijo, 2 o 3 alternativas comparadas contra sus criterios de éxito y la elegida como prototipo React (shadcn/ui) con sus estados; lo que se descubre al ver las pantallas vuelve a la SPEC ([[0012-screen-design-by-alternatives]]). La SPEC completa, con su **plan de pruebas** (escenarios `E-n` por cada criterio), se vincula al issue (`status:ready`) | `specs/active/` |
| 4. Aprobación | **La persona** aprueba la SPEC (`spec.ps1 status … aprobada -By`) y pone `status:approved` | SPEC + issue |
| 5. Desarrollo | Skill `develop`: el desarrollo corre en segundo plano (Sonnet, misma carpeta y rama de la SPEC); PR hacia `develop` con `SPEC-NNN` y `Refs #N` | Rama `spec/…` |
| 6. Validación | Skill `validate-tests` (no el desarrollador): trazabilidad, aserciones, oráculos y ejecución → `aprobado` / `rechazado` / `requiere-revision`; CI; **la persona** decide lo que requiere revisión, revisa y mergea | PR + `specs/validations/` |
| 7. Documentación | La Action `document` corre la skill `document-changes`: vaults actualizadas, SPEC archivada, PR de docs con `Closes #N` | Rama `docs/…` |
| 8. Cierre | **La persona** mergea el PR de docs y el issue se cierra solo | GitHub |

Por qué cada pieza es lo que es:

- **Planificación en la sesión principal:** necesita conversar con la persona; un trabajo en segundo plano no puede preguntar a mitad de camino.
- **Desarrollo en segundo plano:** es trabajo autónomo; corre con su propio contexto (no carga el de la sesión), un modelo más chico y en la rama de la SPEC ([[0013-main-develop-branches]]). Cada trabajo es un subagente propio en `.claude/agents/` (`tests-worker`, `dev-worker`, y también `research-worker` y `design-worker` para las otras skills), con su modelo y las skills que necesita precargadas en `skills:`; así arranca siempre con `search-knowledge` cargada, sin depender de que la lea.
- **Documentación como GitHub Action:** se dispara al mergear sin que nadie lo pida, y documenta el código mergeado, no la SPEC.

**Trazabilidad obligatoria:** al cerrar, cada issue queda relacionado con su SPEC, PR de implementación, PR de documentación, tests,
ADR y páginas de la wiki modificadas, en un comentario `## Trazabilidad` del issue y en la sección "Cierre" de la SPEC archivada.
Lo que no corresponde se marca "No aplica"; `spec.ps1 archive` rechaza una tabla incompleta.

Separación sin duplicar: la **SPEC** es el registro de lo que se acordó construir (`specs/active/` → `specs/archive/`);
la **wiki** describe el estado actual del sistema.

## Consecuencias

- Cada funcionalidad nueva deja la wiki al día; un agente futuro entiende las decisiones sin reconstruir la historia.
- Más pasos por cambio; para arreglos triviales se puede saltear la SPEC (la Action documenta igual a partir del diff).
- La Action necesita el secreto `ANTHROPIC_API_KEY` y consume minutos de Actions y tokens por cada merge.
- `spec.ps1` no puede saber si quien aprueba es una persona: la regla vive en las skills y en la revisión de los PR.

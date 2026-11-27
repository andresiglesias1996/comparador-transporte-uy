---
titulo: Roles, skills y agentes
tipo: concepto
area: agentes
tags: [tecnica, concepto]
actualizado: 2026-11-25
responsable: Andrés
relacionados:
  - "[[0007-flujo-spec-wiki-agentes]]"
  - "[[0006-issues-para-agentes]]"
  - "[[actualizar-valores]]"
  - "[[agregar-factor]]"
---

# Roles, skills y agentes

**Las skills son la entrada** a cada tarea; el chat principal las usa y, cuando el trabajo es autónomo, lanza un agente en segundo plano
con permisos acotados. La documentación la hace una GitHub Action al mergear. Flujo completo: [[0007-flujo-spec-wiki-agentes]].

- **Skill** (`.claude/skills/`): el procedimiento, el *cómo*. Se carga en quien la usa.
- **Agente** (`.claude/agents/`): un trabajador aparte, con su propio contexto, modelo y permisos. Trabaja solo y devuelve un informe; no conversa.

## Cada rol

| Rol | Skill | Quién lo ejecuta | Modelo | Puede modificar | No puede |
| --- | --- | --- | --- | --- | --- |
| Arquitecto / analista | `especificar` | Chat principal, conversando con la persona | El de la sesión | Issues (comentarios, `estado:preparado`), `specs/active/`, ADR "propuesta" | Código; aprobar la SPEC o poner `estado:aprobado` |
| Desarrollador | `desarrollar` (lanza) + `testing` (la usa el agente) | Agente `desarrollador` en segundo plano, en un worktree | Sonnet | `apps/`, `packages/`, tests, config; en la SPEC solo "Desviaciones", `estado`, `pr` | Cambiar requisitos o criterios; editar las vaults; mergear |
| QA / validación de tests | `validar-tests` (+ `validar.ps1`) | Chat principal tras el desarrollo; parte automática en CI | El de la sesión | El informe `specs/validaciones/SPEC-NNN.md` | Modificar tests o código; aprobar un `requiere-revision`; validar tests escritos por la misma sesión |
| Documental | `documentar-cambios` | GitHub Action `documentar` al mergear un PR (o a mano) | El de la Action | `vaults/`, "Cierre" de la SPEC, archivar la SPEC, PR de docs | Código, tests, datos; documentar lo no implementado; mergear |
| Investigador | `investigar` | 3 agentes `investigador` en segundo plano | Haiku | Su nota en `investigaciones/` | Otras notas o datos |
| Explicador (producto) | — | La web, en producción | — | Nada | Calcular números por su cuenta |

## Qué decide una persona

| Actividad | Autonomía |
| --- | --- |
| Crear el issue (aunque esté incompleto) | Persona |
| Investigar, proponer alternativas, ejecutar tests | Automática |
| Preparar el issue y redactar la SPEC | Chat principal con la persona |
| Aprobar (SPEC `aprobada` + `estado:aprobado`) | **Persona** |
| Implementar | Agente desarrollador |
| Validar los tests contra el plan | Skill `validar-tests` (automática + criterio) |
| Decidir los `requiere-revision` de la validación | **Persona** |
| Revisar y mergear el PR de código | **Persona** |
| Proponer cambios en la wiki | Action `documentar` (automática al mergear) |
| Revisar y mergear el PR de documentación (cierra el issue) | **Persona** |
| Archivar la SPEC | Automática dentro del PR de documentación |

## Reglas comunes

- Leer `AGENTS.md` antes de empezar.
- Ante un dato faltante: marcar `TODO` y avisar.
- Todo cambio pasa por PR revisado por una persona.

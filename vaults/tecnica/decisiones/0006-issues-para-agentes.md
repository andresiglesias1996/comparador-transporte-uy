---
titulo: "ADR 0006: Trabajo con issues escritos para agentes"
tipo: decision
area: proyecto
tags: [tecnica, decision]
actualizado: 2026-11-25
responsable: Andrés
relacionados:
  - "[[2026-11-25-github-issues-sintesis]]"
  - "[[roles]]"
  - "[[backlog-inicial]]"
  - "[[0007-flujo-spec-wiki-agentes]]"
---

# ADR 0006: Trabajo con issues escritos para agentes

**Estado:** aceptada · **Fecha:** 2026-11-25

## Contexto

Parte del trabajo lo van a hacer agentes de IA. Para un agente, el issue es el prompt: los issues autocontenidos, con alcance chico
y criterios verificables se mergean mucho más (77% contra 46% en un estudio de 3.180 PRs de Copilot) ([[2026-11-25-github-issues-sintesis]]).

## Decisión

1. Todo issue usa la plantilla `.github/ISSUE_TEMPLATE/issue.yml`: tipo, objetivo, problema (contexto, necesidad, impacto),
   alcance (incluye / no incluye), criterios de aceptación adaptados al tipo, referencias y notas. Solo el objetivo es obligatorio.
2. **Tres estados con etiquetas:** `estado:inicial` (idea incompleta) → `estado:preparado` (objetivo, alcance y criterios claros, SPEC en revisión)
   → `estado:aprobado` (lo pone solo una persona; autoriza el desarrollo).
3. **Un issue = un PR.** Si no entra en un PR, se divide en sub-issues.
4. Flujo: ver [[0007-flujo-spec-wiki-agentes]] (issue → SPEC aprobada → desarrollo → actualización de la wiki).
5. Empezar por tareas de bajo riesgo (datos, tests, esqueleto) antes que lógica crítica.

## Consecuencias

- Escribir el issue lleva más tiempo, pero baja el retrabajo.
- Hace falta subir el repo a GitHub para usar issues, plantillas y etiquetas. Mientras tanto, el backlog vive en [[backlog-inicial]].

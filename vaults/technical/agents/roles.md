---
titulo: Roles y skills
tipo: concepto
area: agentes
tags: [technical, concepto]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[0007-spec-wiki-agents-flow]]"
  - "[[0006-issues-for-agents]]"
  - "[[update-values]]"
  - "[[add-factor]]"
---

# Roles y skills

**Solo hay skills** (`.claude/skills/`), no hay agentes definidos. Tu sesión principal usa las skills y conversa contigo.
Las skills que hacen trabajo pesado (`research`, `design-screens`, `develop`) lo lanzan **en segundo plano**, con su propio contexto, un modelo elegido
y las instrucciones que viven dentro de la skill (`worker.md`). A tu sesión solo vuelve el informe, así su contexto no se llena.
La documentación la hace una GitHub Action al mergear. Flujo completo: [[0007-spec-wiki-agents-flow]].

## Cada rol

| Rol | Skill | Quién lo ejecuta | Modelo | Puede modificar | No puede |
| --- | --- | --- | --- | --- | --- |
| Arquitecto / analista | `specify` | Chat principal, conversando con la persona | El de la sesión | Issues (comentarios, `status:ready`), `specs/active/`, ADR "propuesta" | Código; aprobar la SPEC o poner `status:approved` |
| Diseñador de pantallas | `design-screens` | Sesión principal con la persona (brief, alternativas y elección) + un armado de prototipo por alternativa, en paralelo y en segundo plano, con `design-screens/worker.md` | Sonnet | `apps/web/src/screens/`, componentes nuevos en `packages/ui/` y la sección "Pantallas" de la SPEC | Código; decidir datos o reglas que la SPEC no define |
| Autor de tests | `develop` (lanza) + `testing` (la sigue el trabajo) | Trabajo en segundo plano con `develop/tests-worker.md`, antes del desarrollo (rojo) y después (mutación y evidencia), en la misma carpeta | Sonnet | Tests, datos de prueba, esqueletos de las firmas de la SPEC; en la SPEC solo "Evidencia de pruebas" | Implementar lógica; cambiar el plan de pruebas |
| Desarrollador | `develop` (lanza) | Trabajo en segundo plano con `develop/worker.md`, después de los tests en rojo, en la misma carpeta, sobre la rama de la SPEC | Sonnet | `apps/`, `packages/` (código de producción), config; en la SPEC solo "Desviaciones" | Crear o cambiar tests; cambiar requisitos o criterios; editar las vaults; mergear (ADR 0014) |
| QA / validación de tests | `validate-tests` (+ `validate.ps1`) | Chat principal tras el desarrollo; parte automática en CI | El de la sesión | El informe `specs/validations/SPEC-NNN.md` | Modificar tests o código; aprobar un `requiere-revision`; validar tests escritos por la misma sesión |
| Dogfooder | `dogfood` | Trabajo en segundo plano (local) o Action `dogfood`, con `dogfood/worker.md` | Haiku | Solo un informe JSON y capturas | Leer el repo; comentar o crear issues (lo hace `publish.ps1`); cargar datos reales en producción |
| Documental | `document-changes` | GitHub Action `document` al mergear un PR (o a mano) | El de la Action | `vaults/`, "Cierre" de la SPEC, archivar la SPEC, PR de docs | Código, tests, datos; documentar lo no implementado; mergear |
| Investigador | `research` | 3 trabajos en segundo plano con `research/worker.md` | Haiku | Su nota en `research/` | Otras notas o datos |
| Explicador (producto) | — | La web, en producción | — | Nada | Calcular números por su cuenta |

## Qué decide una persona

| Actividad | Autonomía |
| --- | --- |
| Crear el issue (aunque esté incompleto) | Persona |
| Investigar, proponer alternativas, ejecutar tests | Automática |
| Preparar el issue y redactar la SPEC | Chat principal con la persona |
| Aprobar (SPEC `aprobada` + `status:approved`) | **Persona** |
| Implementar | Agente desarrollador |
| Validar los tests contra el plan | Skill `validate-tests` (automática + criterio) |
| Decidir los `requiere-revision` de la validación | **Persona** |
| Revisar y mergear el PR de código | **Persona** |
| Proponer cambios en la wiki | Action `document` (automática al mergear) |
| Revisar y mergear el PR de documentación (cierra el issue) | **Persona** |
| Archivar la SPEC | Automática dentro del PR de documentación |

## Reglas comunes

- Leer `AGENTS.md` antes de empezar.
- Ante un dato faltante: marcar `TODO` y avisar.
- Todo cambio pasa por PR revisado por una persona.

---
name: especificar
description: Prepara un issue y lo convierte en una SPEC aprobable, conversando con la persona en el chat principal (rol de arquitecto/analista). Investiga la base, cuestiona contradicciones, evalúa alternativas y propone criterios de aceptación. Usala cuando haya un issue nuevo o una idea que diseñar antes de programar (fase 1).
---

# Especificar: de issue a SPEC aprobada

La ejecuta el **chat principal**, conversando con la persona. No se delega a un agente: necesita ida y vuelta.

## Estados del issue (etiquetas de GitHub)

| Etiqueta | Significa | La pone |
| --- | --- | --- |
| `estado:inicial` | Idea o problema, puede estar incompleto | La plantilla, al crear el issue |
| `estado:preparado` | Objetivo, problema, alcance y criterios claros; SPEC en `en-revision` | Esta skill |
| `estado:aprobado` | Autorizado para desarrollo | **Solo la persona** (junto con aprobar la SPEC) |

## Pasos

1. **Leer el issue** (`gh issue view N`). Si es ambiguo, preguntale a la persona antes de seguir.
2. **Buscar lo que ya se sabe** con `buscar-conocimiento`: reglas `R-xx`, decisiones (ADR), arquitectura, investigaciones, pendientes.
3. **Revisar el código** que toca el cambio.
4. **Cuestionar:** mostrale a la persona contradicciones (issue vs wiki vs código), supuestos sin fuente y riesgos.
5. **Investigar si falta algo del mundo real** con la skill `investigar`. Nunca inventes datos.
6. **Evaluar alternativas** con costo, riesgo y esfuerzo; recomendá una.
7. **Preparar el issue:** completá con la persona objetivo, problema, alcance y criterios de aceptación adaptados al tipo
   (una investigación no lleva criterios de software). Registrá preguntas y decisiones como comentarios (`gh issue comment`).
8. **Redactar la SPEC** si el issue implica construir algo:
   `pwsh -NoProfile -File scripts/spec.ps1 nueva <slug> -Issue <n>` y completá todas las secciones
   (criterios verificables numerados `CA-n` con datos de ejemplo, "Notas de la wiki afectadas" con rutas reales, ADR "propuesta" si hay una decisión nueva).
   - **Plan de pruebas, antes de desarrollar:** escenarios `E-n` con tipo (unit, integración, E2E, regresión), datos de entrada,
     resultado esperado y qué cubre (`CA-n`, `R-xx`). Cada criterio tiene al menos un escenario. Sumá casos límite y los riesgos del cambio
     (consultá `vaults/tecnica/testing/riesgos.md` y `golden-set.md`). La persona aprueba el plan junto con la SPEC.
   Para issues de investigación o documentación no hace falta SPEC: se resuelven con `investigar` o editando la wiki.
9. **Validar y pasar a revisión:** `spec.ps1 validar SPEC-NNN` y `spec.ps1 estado SPEC-NNN en-revision`.
   Vinculá la SPEC en un comentario del issue y poné la etiqueta `estado:preparado`.
10. **Pedir la aprobación.** La persona aprueba haciendo las dos cosas:
    `pwsh -NoProfile -File scripts/spec.ps1 estado SPEC-NNN aprobada -Por <nombre>` y la etiqueta `estado:aprobado` en el issue.
    **Nunca las hagas vos.**

## Reglas

- Una SPEC = un issue = un PR. Si no entra en un PR, dividí el issue.
- Si la persona pide cambios, la SPEC sigue en `en-revision` (o vuelve a `borrador`) hasta que la apruebe.

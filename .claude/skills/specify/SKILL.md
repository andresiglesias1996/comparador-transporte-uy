---
name: specify
description: Prepara un issue y lo convierte en una SPEC aprobable, conversando con la persona en el chat principal (rol de arquitecto/analista). Investiga la base, cuestiona contradicciones, evalúa alternativas y propone criterios de aceptación. Usala cuando haya un issue nuevo o una idea que diseñar antes de programar (fase 1).
---

# Especificar: de issue a SPEC aprobada

La ejecuta el **chat principal**, conversando con la persona. No se delega a un agente: necesita ida y vuelta.

## Estados del issue (etiquetas de GitHub)

| Etiqueta | Significa | La pone |
| --- | --- | --- |
| `status:new` | Idea o problema, puede estar incompleto | La plantilla, al crear el issue |
| `status:ready` | Objetivo, problema, alcance y criterios claros; SPEC en `en-revision` | Esta skill |
| `status:approved` | Autorizado para desarrollo | **Solo la persona** (junto con aprobar la SPEC) |

## Pasos

1. **Leer el issue** (`gh issue view N`). Si es ambiguo, preguntale a la persona antes de seguir.
2. **Buscar lo que ya se sabe** con `search-knowledge`: reglas `R-xx`, decisiones (ADR), arquitectura, investigaciones, pendientes.
3. **Revisar el código** que toca el cambio.
4. **Cuestionar:** mostrale a la persona contradicciones (issue vs wiki vs código), supuestos sin fuente y riesgos.
5. **Investigar si falta algo del mundo real** con la skill `research`. Nunca inventes datos.
6. **Evaluar alternativas** con costo, riesgo y esfuerzo; recomendá una.
7. **Preparar el issue:** completá con la persona objetivo, problema, alcance y criterios de aceptación adaptados al tipo
   (una investigación no lleva criterios de software). Registrá preguntas y decisiones como comentarios (`gh issue comment`).
Para issues de investigación o documentación no hace falta SPEC: se resuelven con `research` o editando la wiki.
Si el issue implica construir algo, la SPEC **se escribe con la persona, por versiones**: primero lo que se sabe, después se mira
(las pantallas, si las hay) y con lo que aparece se completa. La SPEC sigue en `borrador` todo ese tiempo.

8. **Versión 1 de la SPEC, con la persona.** Primero la rama, desde `develop` actualizado (`git switch develop` y `git pull`):
   `git switch -c spec/SPEC-NNN-<slug>` (el mismo slug que el archivo de la SPEC). Después
   `pwsh -NoProfile -File scripts/spec.ps1 new <slug> -Issue <n>` y completá, conversando: contexto, requisitos, fuera de alcance,
   criterios `CA-n` con datos de ejemplo y, si toca `apps/web/`, el **brief** de "Pantallas" (historia de usuario, qué hace, qué ve,
   datos, capacidades y criterios de éxito). El diseño técnico y el plan de pruebas pueden quedar a medias: se cierran en el paso 10.
   Commiteala (`docs(spec): SPEC-NNN versión 1`).
9. **Ver las pantallas y corregir la SPEC** (solo si toca `apps/web/`; si no, escribí "No aplica" en "Pantallas" y seguí).
   Usá la skill `design-screens` a partir de la versión 1. Al ver las alternativas en la galería de prototipos, la persona suele descubrir lo que faltaba:
   un dato que no está, un estado o caso que nadie pensó, un requisito o criterio nuevo, algo que sobra.
   - Cada hallazgo **vuelve a la SPEC**: requisitos, fuera de alcance, `CA-n` y brief. Anotalo en "Cambios a la SPEC al ver las pantallas"
     (subsección "Elegida").
   - Si el hallazgo cambia el brief (capacidades o criterios de éxito), las alternativas ya no son comparables: ajustá la elegida o,
     si cambia la forma de la tarea, generá alternativas nuevas.
   - Si falta un dato del mundo real, se investiga con `research`; no se completa de memoria.
   - Repetí hasta que la persona esté conforme con las pantallas y con la SPEC. Commiteá cada versión.
10. **Completar la SPEC** con lo que ya se vio:
   - **Diseño técnico a nivel de código:** la SPEC toma las decisiones; el desarrollador (un modelo más chico) solo implementa.
     Completá todas las subsecciones de "Diseño": archivos a crear o modificar con su responsabilidad; tipos, firmas exportadas
     y contratos de la API en un bloque `ts` (las props del prototipo elegido entran acá); flujo de datos; errores y casos borde;
     dependencias nuevas con versión y motivo (o "Ninguna"); decisiones de implementación con su porqué; orden de implementación en pasos verificables.
     Prueba de fuego: ¿un desarrollador que solo lee la SPEC y el código existente puede implementarla sin decidir nada de diseño?
     Si no, falta detalle. No escribas la implementación: firmas y contratos sí, cuerpos de funciones no.
   - **Plan de pruebas (la estrategia de tests del cambio), al terminar el diseño y antes de desarrollar:**
     - **Análisis de impacto:** qué partes toca (motor, datos, API, pantallas, servicios externos), qué tests existentes se ven afectados
       y qué tipos de test nuevos hacen falta (guía: `.claude/skills/testing/references/testing-strategy.md`).
     - **Escenarios** `E-n` con tipo (`unit`, `integration`, `screen`, `e2e`, `regression`), datos de entrada, resultado esperado,
       qué cubre (`CA-n`, `R-xx`) y oráculo. Cada criterio tiene al menos un escenario; cada estado de pantalla y cada `CE-n`
       automatizable, también. Sumá casos límite y los riesgos del cambio (consultá `vaults/technical/testing/risks.md` y `golden-set.md`).
     - Con este plan, el trabajo de tests de la skill `develop` escribe los tests **antes** del código (ADR 0014): tiene que alcanzar
       para escribirlos sin decidir nada.
   - "Notas de la wiki afectadas" con rutas reales, y un ADR "propuesta" si hay una decisión nueva.
11. **Validar y pasar a revisión:** `spec.ps1 validate SPEC-NNN` y `spec.ps1 status SPEC-NNN en-revision`.
   Commiteá la SPEC en su rama (`docs(spec): SPEC-NNN <título>`) y subila (`git push -u origin spec/SPEC-NNN-<slug>`)
   para que la persona la pueda leer. Vinculá la SPEC en un comentario del issue y poné la etiqueta `status:ready`.
12. **Pedir la aprobación.** La persona aprueba la SPEC y las pantallas juntas, haciendo las dos cosas:
    `pwsh -NoProfile -File scripts/spec.ps1 status SPEC-NNN aprobada -By <nombre>` y la etiqueta `status:approved` en el issue.
    **Nunca las hagas vos.** Después commiteá ese cambio (`docs(spec): aprueba SPEC-NNN`): la skill `develop` parte de ese commit.

## Reglas

- Una SPEC = un issue = un PR. Si no entra en un PR, dividí el issue.
- La SPEC la escribe la persona con vos: no la redactes entera y la presentes al final. Mostrale cada versión y preguntá lo que falte.
- Si la persona pide cambios, la SPEC sigue en `en-revision` (o vuelve a `borrador`) hasta que la apruebe.
- Si en revisión aparece algo que cambia las pantallas, vuelve a `borrador` y al paso 9.

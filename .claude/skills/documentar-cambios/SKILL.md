---
name: documentar-cambios
description: Después de mergear un PR, compara lo implementado con su SPEC, actualiza las vaults con el funcionamiento real del sistema, archiva la SPEC y abre un PR de documentación que cierra el issue. La corre la GitHub Action "documentar" al mergear; también se puede correr a mano (fase 3).
---

# Documentar los cambios de un PR mergeado

## Regla de oro

**Se documenta el código mergeado, no la SPEC.** Si algo estaba planeado pero no se implementó, no va a la wiki como real.

## Pasos

1. **Identificar el PR, la SPEC y el issue:**
   - `gh pr view <N> --json title,body,mergeCommit,baseRefName` (la Action pasa el número de PR).
   - En el cuerpo del PR buscá `SPEC-NNN` y `Refs #N`. Si el PR no tiene SPEC (arreglo chico), documentá igual a partir del diff.
2. **Juntar la evidencia:**
   - La SPEC (`specs/active/SPEC-NNN-*.md`), en especial "Desviaciones" y "Notas de la wiki afectadas".
   - El diff real del merge: `git show --stat <mergeCommit>` y `git diff <mergeCommit>^1 <mergeCommit>`.
   - Los tests nuevos o cambiados: describen el comportamiento verificable.
3. **Listar qué cambió de verdad:** reglas de negocio, módulos, flujos, datos, decisiones.
4. **Encontrar las notas afectadas** con `buscar-conocimiento` (no solo las que lista la SPEC).
5. **Actualizar solo lo afectado:**
   - Negocio (`vaults/negocio/`): reglas `R-xx`, medios, gastos, factores.
   - Técnica (`vaults/tecnica/`): arquitectura, módulos, flujos, convenciones, testing.
   - ADR: "propuesta" implementada → "aceptada"; reemplazada → "reemplazada por …" (no se borra).
   - En cada nota tocada: `actualizado:` con la fecha y enlaces `[[...]]` correctos.
6. **Comparar con la SPEC:** si la implementación difiere, documentá la implementación y anotá la diferencia.
7. **Detectar contradicciones:** corregí las notas que el cambio vuelve falsas; reportá las dudosas sin cambiarlas.
8. **Verificar:** `pwsh -NoProfile -File .claude/skills/buscar-conocimiento/buscar.ps1 rotos` sin errores.
9. **Cerrar la SPEC:**
   - `pwsh -NoProfile -File scripts/spec.ps1 estado SPEC-NNN implementada -PR "#<N>"`
   - Completá "Cierre": diferencias con la SPEC, contradicciones y la tabla **Trazabilidad** (ver abajo).
   - `pwsh -NoProfile -File scripts/spec.ps1 archivar SPEC-NNN` (falla si la trazabilidad está incompleta).
10. **Abrir el PR de documentación** en la rama `docs/SPEC-NNN` (o `docs/pr-<N>`), con la etiqueta `documentacion`:
    lista de notas cambiadas y el motivo de cada cambio, y `Closes #<issue>` para que el issue se cierre al mergearlo.
11. **Publicar la trazabilidad en el issue:** un comentario que empiece con `## Trazabilidad` y tenga la misma tabla.
    Si ya existe un comentario así, editalo (`gh issue comment <issue> --edit-last` o la API) en vez de crear otro.

## Trazabilidad (obligatoria)

Cada issue termina relacionado con todo lo que generó. Lo que no corresponde se marca **"No aplica"**, nunca se deja vacío.

| Elemento | Qué poner | Cuándo es "No aplica" |
| --- | --- | --- |
| Issue | `#N` | Nunca |
| SPEC | `SPEC-NNN` (archivada) | Arreglos chicos, investigaciones, documentación |
| PR de implementación | `#N` | Issues de investigación o solo de documentación |
| PR de documentación | `#N` (el que abrís ahora) | Nunca, salvo que no cambie ninguna nota |
| Tests | Archivos o nombres de tests (con su `R-xx`) | Cuando no hay código |
| ADR | `NNNN-nombre` nuevos o cambiados | Cuando no hubo decisión arquitectónica |
| Páginas de la wiki modificadas | Rutas `vaults/...` | Cuando el cambio no afecta la wiki (explicar por qué) |

## Límites

- No toques código, tests ni `datos/`.
- No mergees: el PR de documentación lo revisa y mergea una persona.

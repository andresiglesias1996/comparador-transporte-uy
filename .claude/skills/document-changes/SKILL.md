---
name: document-changes
description: Después de mergear un PR, compara lo implementado con su SPEC, actualiza las vaults con el funcionamiento real del sistema, archiva la SPEC y abre un PR de documentación que cierra el issue. La corre la GitHub Action "document" al mergear; también se puede correr a mano (fase 3).
---

# Documentar los cambios de un PR mergeado

## Regla de oro

**Se documenta la implementación final: el código mergeado, leído junto con la SPEC tal como quedó al cerrar el PR.** La SPEC dice qué se
acordó y por qué; el código dice qué se hizo. Si algo estaba planeado pero no se implementó, no va a la wiki como real.
Después de este paso la SPEC queda archivada como registro histórico y no se vuelve a editar (ADR 0015): lo vivo es la wiki.

## Pasos

1. **Identificar el PR, la SPEC y el issue:**
   - `gh pr view <N> --json title,body,mergeCommit,baseRefName` (la Action pasa el número de PR; es un PR mergeado en `develop`).
   - En el cuerpo del PR buscá `SPEC-NNN` y `Refs #N`. Si el PR no tiene SPEC (arreglo chico), documentá igual a partir del diff.
2. **Juntar la evidencia:**
   - La SPEC final (`specs/active/SPEC-NNN-*.md`, como quedó en el PR), en especial "Cambios durante el desarrollo", "Desviaciones"
     y "Notas de la wiki afectadas".
   - El diff real del merge: `git show --stat <mergeCommit>` y `git diff <mergeCommit>^1 <mergeCommit>`.
   - Los tests nuevos o cambiados: describen el comportamiento verificable.
   - El comentario de la Action `review` en el PR (`gh pr view <N> --comments`): resume qué cambió y qué prueba cada test. Es una ayuda,
     no una fuente: lo que documentás sale del código y de la SPEC.
3. **Listar qué cambió de verdad:** reglas de negocio, módulos, flujos, datos, decisiones.
4. **Encontrar las notas afectadas** con `search-knowledge` (no solo las que lista la SPEC).
5. **Actualizar solo lo afectado:**
   - Negocio (`vaults/business/`): reglas `R-xx`, medios, gastos, factores.
   - Técnica (`vaults/technical/`): arquitectura, módulos, flujos, convenciones, testing.
   - ADR: "propuesta" implementada → "aceptada"; reemplazada → "reemplazada por …" (no se borra).
   - Pantallas: si la SPEC tiene "Patrones que pasan a `ui-design`", agregalos a "Patrones establecidos" de `vaults/technical/ui-design.md` con la SPEC de origen.
   - En cada nota tocada: `actualizado:` con la fecha y enlaces `[[...]]` correctos.
6. **Comparar con la SPEC:** si la implementación difiere, documentá la implementación y anotá la diferencia.
7. **Detectar contradicciones:** corregí las notas que el cambio vuelve falsas; reportá las dudosas sin cambiarlas.
8. **Verificar:** `pwsh -NoProfile -File .claude/skills/search-knowledge/search.ps1 broken` sin errores.
9. **Cerrar la SPEC:**
   - `pwsh -NoProfile -File scripts/spec.ps1 status SPEC-NNN implementada -PR "#<N>"`
   - Completá "Cierre": diferencias con la SPEC, contradicciones y la tabla **Trazabilidad** (ver abajo).
   - `pwsh -NoProfile -File scripts/spec.ps1 archive SPEC-NNN` (falla si la trazabilidad está incompleta).
10. **Commitear en la rama `docs/SPEC-NNN`** (o `docs/pr-<N>`), creada desde `develop`: `docs(wiki): documenta SPEC-NNN`.
    En la tabla Trazabilidad de la SPEC, "PR de documentación" es `este PR (docs/SPEC-NNN)`.
11. **Preparar el PR y la trazabilidad**, según dónde corras:
    - **En la Action `document`** (no podés hacer push: tu token solo lee): escribí en `.docs-out/`
      - `publish.json`: `{ "branch": "docs/SPEC-NNN", "title": "docs: …", "issue": <N o null> }`;
      - `pr.md`: el cuerpo del PR, con la lista de notas cambiadas, el motivo de cada cambio y `Closes #<issue>`;
      - `trazabilidad.md`: el comentario para el issue, que empieza con `## Trazabilidad` y tiene la misma tabla, con `{{PR_DOCS}}`
        donde va el número del PR de documentación.
      El paso siguiente de la Action hace el push y abre el PR con el secreto `DOCS_PR_TOKEN` (así el PR dispara el CI) y comenta en el issue.
    - **A mano:** `git push`, `gh pr create --base develop --label documentation` con ese cuerpo, y el comentario `## Trazabilidad` en el issue
      (si ya existe uno, editalo en vez de crear otro).
    Al mergear el PR de documentación, el job `close-issues` cierra el issue (`main` es la rama principal, ADR 0013).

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

- No edites SPEC ya archivadas (`specs/archive/`): son registro histórico. El CI rechaza un PR que las cambie.
- No toques código, tests ni `data/`.
- No mergees: el PR de documentación lo revisa y mergea una persona.

---
name: desarrollar
description: Implementa una SPEC aprobada lanzando el agente "desarrollador" en segundo plano y en un worktree aislado; al terminar revisa el resultado y se lo presenta a la persona. Usala cuando la persona pida desarrollar una SPEC en estado "aprobada" (fase 2 del flujo SPEC → desarrollo → documentación).
---

# Desarrollar una SPEC

La ejecuta el **chat principal**. El trabajo lo hace el agente `desarrollador` en segundo plano.

## 1. Verificar que se puede desarrollar

```powershell
pwsh -NoProfile -File scripts/spec.ps1 listar
pwsh -NoProfile -File scripts/spec.ps1 validar SPEC-NNN
```

- La SPEC tiene que estar en `aprobada`. Si no, **pará** y decíselo a la persona: sin aprobación no hay desarrollo.
- Si la SPEC es grande, proponé dividirla antes de empezar.

## 2. Lanzar el agente

Una llamada al tool Agent con:

- `subagent_type: "desarrollador"`, `run_in_background: true`, `isolation: "worktree"` (trabaja en su propia copia del repo).
- Prompt: el ID de la SPEC, la ruta del archivo y, si la persona dio indicaciones extra, esas indicaciones. Nada más: el resto está en la SPEC.

Para SPEC independientes entre sí, se puede lanzar un agente por SPEC en paralelo (nunca dos sobre la misma).

## 3. Revisar lo que devuelve

Cuando el agente termina:

1. Leé su informe y las secciones "Evidencia de pruebas" y "Desviaciones" de la SPEC.
2. **Validá los tests con la skill `validar-tests`** en su rama. El desarrollador escribió los tests; no es quien los certifica.
   - `rechazado`: devolvele el informe al agente con `SendMessage` para que corrija, y validá de nuevo.
   - `requiere-revision`: mostrale cada punto a la persona; si lo acepta, queda firmado en el informe.
   - `aprobado`: seguí.
3. Si hay desviaciones grandes o criterios sin cumplir, no abras el PR: mostráselo a la persona y decidan si se corrige o la SPEC vuelve a `en-revision`.

## Si el agente devuelve un BLOQUEO

El informe empieza con `BLOQUEO SPEC-NNN`: la SPEC no es viable en algún punto o apareció una regla de negocio nueva.

1. **Presentale a la persona** el problema, las alternativas y la recomendación del agente. No decidas vos.
2. **Esperá su decisión.**
3. **Actualizá la SPEC antes de continuar:**
   - `spec.ps1 estado SPEC-NNN en-revision`
   - Ajustá diseño, requisitos o criterios según la decisión; en "Cambios durante el desarrollo" completá Decisión y "Aprobado por".
   - Si es una regla de negocio nueva, agregala a la SPEC (con su `R-xx` propuesto). La wiki se actualiza recién en la fase de documentación,
     cuando la regla esté implementada.
   - **La persona vuelve a aprobar:** `spec.ps1 estado SPEC-NNN aprobada -Por <nombre>` (falla si queda un cambio sin decidir).
   - `spec.ps1 estado SPEC-NNN en-desarrollo`
4. **Retomar:** continuá el mismo agente con `SendMessage` (conserva su contexto), indicándole la decisión y que la SPEC está actualizada.

## 4. Presentar a la persona

Resumen del cambio, desviaciones y cómo probarlo. **La persona revisa y mergea el PR.**
Al mergear, la GitHub Action `documentar` actualiza la wiki sola (fase 3).

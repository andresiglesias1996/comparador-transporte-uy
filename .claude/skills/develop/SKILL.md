---
name: develop
description: Implementa una SPEC aprobada con TDD y dos trabajos en segundo plano (Sonnet, en la misma carpeta y la rama de la SPEC) que corren uno después del otro; primero uno escribe los tests y comprueba que fallen; después otro implementa hasta que pasen, sin tocar los tests. Al terminar valida y se lo presenta a la persona. Usala cuando la persona pida desarrollar una SPEC en estado "aprobada" (fase 2 del flujo SPEC → desarrollo → documentación).
---

# Desarrollar una SPEC (TDD)

La usás en tu sesión principal. El trabajo pesado corre en **segundo plano**, en esta misma carpeta y sobre la rama de la SPEC
(ADR 0013), repartido en **dos trabajos con roles separados** (ADR 0014):

| Trabajo | Instrucciones | Hace | Nunca hace |
| --- | --- | --- | --- |
| Tests | [tests-worker.md](tests-worker.md) | Escribe los tests del plan **antes** del código y comprueba que fallen; después mide con mutation testing, los fortalece y completa la evidencia | Implementar lógica |
| Desarrollo | [worker.md](worker.md) | Implementa la SPEC hasta que los tests pasen | Crear o cambiar tests |

Corren de a uno: nunca dos trabajos a la vez en la carpeta. A tu sesión vuelven solo los informes.

## 1. Verificar que se puede desarrollar

```powershell
pwsh -NoProfile -File scripts/spec.ps1 list
pwsh -NoProfile -File scripts/spec.ps1 validate SPEC-NNN
```

- La SPEC tiene que estar en `aprobada`, con su **plan de pruebas y su análisis de impacto** (se cerraron al final del diseño, en `specify`).
  Si no, **pará** y decíselo a la persona: sin aprobación no hay desarrollo.
- Tenés que estar en la rama de la SPEC (`spec/SPEC-NNN-<slug>`, creada desde `develop`) con **todo commiteado**.
  Revisalo con `git status`; si falta, commiteá `docs(spec): aprueba SPEC-NNN`.
- Si la SPEC es grande, proponé dividirla antes de empezar.
- Los trabajos usan un modelo más chico (Sonnet) porque **la SPEC ya trae el diseño técnico y el plan de pruebas**. Si `validate` marca
  huecos, volvé a `specify` antes de lanzar nada.

Pasá la SPEC a `en-desarrollo` (`spec.ps1 status SPEC-NNN en-desarrollo`) y commiteá ese cambio.

**Mientras corre un trabajo, no toques la carpeta:** no edites archivos, no cambies de rama y no commitees. Podés conversar con la persona,
buscar en la base o investigar.

## 2. Tests en rojo

Una llamada al tool Agent: `subagent_type: "general-purpose"`, `model: "sonnet"`, `run_in_background: true`, sin `isolation`.
Prompt: "Leé `.claude/skills/develop/tests-worker.md` y hacé la primera vuelta (rojo) para la SPEC-NNN (`specs/active/...`)".

Cuando vuelve, revisá el rojo antes de seguir:

1. Corré `run-tests.ps1` vos: los tests nuevos fallan, y fallan por la aserción o por `no implementado`, no por sintaxis, import o datos.
2. "Evidencia de pruebas → Rojo" tiene un renglón por escenario. Los tests `screen` que ya pasan dicen `pasa: protege el prototipo`.
3. Ningún test pasa sin código, salvo esos `screen`. Si alguno pasa, devolvéselo al mismo trabajo con `SendMessage`.

## 3. Implementar hasta verde

Otra llamada al tool Agent con los mismos parámetros. Prompt: "Leé `.claude/skills/develop/worker.md` y seguilo para la SPEC-NNN".
Cuando vuelve, corré `run-tests.ps1`: todos tienen que pasar.

## 4. Mutación y evidencia

Retomá el trabajo de tests con `SendMessage` (conserva su contexto): "Hacé la segunda vuelta (verde, mutación y evidencia)".
Si agrega tests y alguno falla, retomá el trabajo de desarrollo con `SendMessage` para que corrija el código, y volvé a este paso.

## 5. Validar y abrir el PR

1. **Validá con la skill `validate-tests`**: comprueba el plan, el rojo, el verde y que ningún test lo haya tocado el desarrollo.
   - `rechazado`: devolvé cada punto al trabajo que corresponde (tests o desarrollo) con `SendMessage`, y validá de nuevo.
   - `requiere-revision`: mostrale cada punto a la persona; si lo acepta, queda firmado en el informe.
   - `aprobado`: seguí.
2. Si hay desviaciones grandes o criterios sin cumplir, no abras el PR: mostráselo a la persona y decidan si se corrige o la SPEC vuelve a `en-revision`.
3. **Abrir el PR hacia `develop`**, con el OK de la persona: `git push -u origin spec/SPEC-NNN-<slug>` y
   `gh pr create --base develop` con el texto que preparó el desarrollo y la tabla de evidencia (menciona `SPEC-NNN` y `Refs #N`).

## Si un trabajo devuelve un BLOQUEO

Los trabajos en segundo plano no pueden preguntar y quedarse esperando: cuando les falta una decisión, se detienen y su informe empieza con
`BLOQUEO SPEC-NNN`. Vos sos el puente con la persona.

1. **Presentale a la persona** el problema, las alternativas y la recomendación. No decidas vos.
2. **Esperá su decisión.**
3. **Actualizá la SPEC antes de continuar** (el trabajo está detenido, así que podés editar):
   - `spec.ps1 status SPEC-NNN en-revision`
   - Ajustá diseño, requisitos, criterios o plan de pruebas según la decisión; en "Cambios durante el desarrollo" completá Decisión y "Aprobado por".
   - Si es una regla de negocio nueva, agregala a la SPEC (con su `R-xx` propuesto). La wiki se actualiza recién en la fase de documentación.
   - **La persona vuelve a aprobar:** `spec.ps1 status SPEC-NNN aprobada -By <nombre>` (falla si queda un cambio sin decidir).
   - `spec.ps1 status SPEC-NNN en-desarrollo` y commiteá la SPEC actualizada.
4. **Retomar:** si la decisión cambia algún test, primero el trabajo de tests (nuevo rojo); después el de desarrollo. Siempre con `SendMessage`.

## 6. Presentar a la persona

Resumen del cambio, desviaciones y cómo probarlo. **La persona revisa y mergea el PR en `develop`.**
Al mergear, la GitHub Action `document` actualiza la wiki sola (fase 3). A `main` llega después, con una rama `release/`.

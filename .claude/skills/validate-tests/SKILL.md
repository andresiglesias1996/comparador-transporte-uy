---
name: validate-tests
description: Valida que los tests de una SPEC cumplan su plan de pruebas (trazabilidad, aserciones, oráculos y ejecución) y emite un veredicto aprobado / rechazado / requiere-revision con evidencia por escenario. Usala cuando el desarrollo y la segunda vuelta del trabajo de tests terminan, antes del PR. Quien escribió los tests nunca los certifica.
---

# Validar tests contra el plan de pruebas

El trabajo de tests escribe los tests antes del código, con la skill `testing` (que ayuda a **producir** tests de calidad);
**esta skill comprueba que realmente cumplan su propósito**. La ejecuta la sesión principal (nunca un trabajo en segundo plano),
en la rama de la SPEC cuando el trabajo de desarrollo termina (skill `develop`), y el CI corre la parte automática en cada PR.
El informe `specs/validations/SPEC-NNN.md` se commitea en esa rama (`test(spec): validación de tests de SPEC-NNN`): `spec.ps1` lo exige
para pasar la SPEC a `implementada`.

## Tres veredictos

| Veredicto | Cuándo | Qué sigue |
| --- | --- | --- |
| `aprobado` | Todas las condiciones obligatorias se cumplen y no quedan observaciones bloqueantes | Se puede abrir o mergear el PR |
| `rechazado` | Escenarios sin test, tests que fallan o incumplimientos comprobados | Vuelve al trabajo que corresponde (tests o desarrollo) con el informe |
| `requiere-revision` | Algo necesita criterio humano: un oráculo sin justificación, aserciones débiles, un escenario `no aplica`, tests salteados | Decide la persona |

## 1. Comprobaciones automáticas

```powershell
pwsh -NoProfile -File .claude/skills/validate-tests/validate.ps1 all -Spec SPEC-NNN -Command "<comando de tests>" -JUnit <informe.xml>
```

| Acción | Comprueba |
| --- | --- |
| `traceability` | Cada escenario `E-n` del plan tiene uno o más tests que lo nombran |
| `assertions` | Cada test tiene aserciones que comprueban el resultado (no solo que corre); aparece el resultado esperado del plan; el escenario tiene oráculo |
| `run` | Corre los tests, lee el informe JUnit y registra pasa / falla / salteado por escenario |
| `quality` | La evidencia informa cobertura y mutation score (generados con la skill `testing`) y alcanzan los umbrales de `testing.config.json` |
| `tdd` | Desde el commit `docs(spec): aprueba SPEC-NNN`, los tests llegaron antes que el código y solo los cambiaron commits `test(` del trabajo de tests (ADR 0014). Compara contra `-Base` (por defecto `develop`) |

Además, revisá a mano que "Evidencia de pruebas → Rojo" tenga cada escenario fallando por la razón correcta (la aserción o `no implementado`).

El comando de tests y la ruta del informe JUnit se definen con la SPEC del esqueleto de la web (ver `vaults/technical/testing/strategy.md`).
El script escribe `specs/validations/SPEC-NNN.md`.

## 2. Revisión del criterio

Lo automático no ve todo. Leé cada test junto a su escenario y respondé, por escenario:

- ¿La aserción comprueba **el resultado esperado del plan** o algo más débil? (Ej. el plan dice "no viable" y el test solo verifica que no lance error.)
- ¿El test prueba el **comportamiento** o una copia de la implementación (por ejemplo, recalcula el valor con la misma fórmula del código)?
- ¿Los mocks o datos de prueba vacían el escenario (si se mockea el cálculo, no se prueba nada)?
- ¿Están los casos límite que pide el plan?
- ¿El oráculo es legítimo? (Un valor de `current-values` con su fuente, un cálculo a mano con la regla `R-xx`, un caso del golden set.)

Escribí las respuestas en la sección "Revisión del criterio" del informe. **Podés bajar** un escenario de `aprobado` a `requiere-revision`
o `rechazado` con fundamento. **No podés subir** un `rechazado`, ni pasar un `requiere-revision` a `aprobado`: eso lo decide la persona.

## 3. Cerrar el veredicto

- **`rechazado`:** devolvé cada punto al trabajo que corresponde (tests si el problema es un test; desarrollo si es el código), con `SendMessage`, para que corrija; después validá de nuevo.
- **`requiere-revision`:** mostrale a la persona cada punto. Si los acepta, escribí en el informe `Revisado por: <nombre>` y su justificación.
- **`aprobado`:** seguí con el PR.

Copiá la tabla de resumen por escenario a "Evidencia de pruebas" de la SPEC y al PR.

## Reglas

- No modifiques tests ni código: solo validás.
- `spec.ps1` no deja pasar una SPEC a `implementada` sin un informe `aprobado`, o `requiere-revision` con `Revisado por`.

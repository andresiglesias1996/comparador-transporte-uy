---
name: validar-tests
description: Valida que los tests de una SPEC cumplan su plan de pruebas (trazabilidad, aserciones, oráculos y ejecución) y emite un veredicto aprobado / rechazado / requiere-revision con evidencia por escenario. Usala después de que el desarrollador termina, antes del PR. Quien escribió los tests nunca los certifica.
---

# Validar tests contra el plan de pruebas

El desarrollador escribe los tests con la skill `testing` (que ayuda a **producir** tests de calidad);
**esta skill comprueba que realmente cumplan su propósito**. La ejecuta el chat principal (nunca el agente
`desarrollador`), y el CI corre la parte automática en cada PR.

## Tres veredictos

| Veredicto | Cuándo | Qué sigue |
| --- | --- | --- |
| `aprobado` | Todas las condiciones obligatorias se cumplen y no quedan observaciones bloqueantes | Se puede abrir o mergear el PR |
| `rechazado` | Escenarios sin test, tests que fallan o incumplimientos comprobados | Vuelve al desarrollador con el informe |
| `requiere-revision` | Algo necesita criterio humano: un oráculo sin justificación, aserciones débiles, un escenario `no aplica`, tests salteados | Decide la persona |

## 1. Comprobaciones automáticas

```powershell
pwsh -NoProfile -File .claude/skills/validar-tests/validar.ps1 todo -Spec SPEC-NNN -Comando "<comando de tests>" -JUnit <informe.xml>
```

| Acción | Comprueba |
| --- | --- |
| `trazabilidad` | Cada escenario `E-n` del plan tiene uno o más tests que lo nombran |
| `aserciones` | Cada test tiene aserciones que comprueban el resultado (no solo que corre); aparece el resultado esperado del plan; el escenario tiene oráculo |
| `ejecutar` | Corre los tests, lee el informe JUnit y registra pasa / falla / salteado por escenario |
| `calidad` | La evidencia informa cobertura y mutation score (generados con la skill `testing`) y alcanzan los umbrales de `testing.config.json` |

El comando de tests y la ruta del informe JUnit se definen con la SPEC del esqueleto de la web (ver `vaults/tecnica/testing/estrategia.md`).
El script escribe `specs/validaciones/SPEC-NNN.md`.

## 2. Revisión del criterio

Lo automático no ve todo. Leé cada test junto a su escenario y respondé, por escenario:

- ¿La aserción comprueba **el resultado esperado del plan** o algo más débil? (Ej. el plan dice "no viable" y el test solo verifica que no lance error.)
- ¿El test prueba el **comportamiento** o una copia de la implementación (por ejemplo, recalcula el valor con la misma fórmula del código)?
- ¿Los mocks o datos de prueba vacían el escenario (si se mockea el cálculo, no se prueba nada)?
- ¿Están los casos límite que pide el plan?
- ¿El oráculo es legítimo? (Un valor de `valores-actuales` con su fuente, un cálculo a mano con la regla `R-xx`, un caso del golden set.)

Escribí las respuestas en la sección "Revisión del criterio" del informe. **Podés bajar** un escenario de `aprobado` a `requiere-revision`
o `rechazado` con fundamento. **No podés subir** un `rechazado`, ni pasar un `requiere-revision` a `aprobado`: eso lo decide la persona.

## 3. Cerrar el veredicto

- **`rechazado`:** devolvé el informe al agente `desarrollador` (con `SendMessage`, conserva su contexto) para que corrija; después validá de nuevo.
- **`requiere-revision`:** mostrale a la persona cada punto. Si los acepta, escribí en el informe `Revisado por: <nombre>` y su justificación.
- **`aprobado`:** seguí con el PR.

Copiá la tabla de resumen por escenario a "Evidencia de pruebas" de la SPEC y al PR.

## Reglas

- No modifiques tests ni código: solo validás.
- `spec.ps1` no deja pasar una SPEC a `implementada` sin un informe `aprobado`, o `requiere-revision` con `Revisado por`.

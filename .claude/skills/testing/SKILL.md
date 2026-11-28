---
name: testing
description: Guía para diseñar, escribir y mejorar los tests de un cambio con TDD (primero en rojo, después verde) y demostrar que son efectivos con mutation testing y cobertura. La sigue el trabajo de tests de la skill develop; el desarrollador no escribe tests. Para la validación independiente antes del PR está validate-tests.
---

# Testing: producir tests que detectan errores

Esta skill ayuda a **producir** tests de calidad. La sigue el **trabajo de tests** (skill `develop`, `tests-worker.md`), que escribe los
tests **antes** del código (TDD, ADR 0014). El desarrollador no escribe tests. Quien los **certifica** es otra skill, `validate-tests`.
Los comandos de cada herramienta están en `testing.config.json` (raíz del repo).

## Etapas

| # | Etapa | Qué hacés | Herramienta |
| --- | --- | --- | --- |
| 1 | Analizar | Leé la SPEC: criterios `CA-n`, **análisis de impacto**, escenarios `E-n` con su tipo, oráculos, reglas `R-xx` y riesgos | SPEC, `search-knowledge` |
| 2 | Diseñar | Por escenario, los datos y las aserciones según su tipo (`unit`, `integration`, `screen`, `e2e`, `regression`) | [testing-strategy](references/testing-strategy.md) |
| 3 | Escribir | Un test (o más) por escenario, con `E-n` y `R-xx` en el nombre; aserciones sobre el resultado esperado | [test-quality](references/test-quality.md) |
| 4 | Rojo | Corré los tests **antes del código**: cada uno falla por la aserción o por `no implementado`, no por sintaxis o imports | `scripts/run-tests.ps1` |
| — | *(el desarrollo implementa hasta que pasan)* | | |
| 5 | Verde | Corré los tests: todos pasan. Si uno falla, no lo ajustes para que pase: informalo | `scripts/run-tests.ps1` |
| 6 | Mutar | Mutation testing sobre el código del cambio | `scripts/run-mutation.ps1` |
| 7 | Mejorar | Por cada mutante vivo: agregá o fortalecé un test, o justificá que es equivalente | [test-quality](references/test-quality.md) |
| 8 | Informar | Completá "Evidencia de pruebas" de la SPEC: Rojo, Verde, cobertura y mutation score | `scripts/coverage-report.ps1` |

```powershell
pwsh -NoProfile -File .claude/skills/testing/scripts/run-tests.ps1
pwsh -NoProfile -File .claude/skills/testing/scripts/coverage-report.ps1
pwsh -NoProfile -File .claude/skills/testing/scripts/run-mutation.ps1
```

Cada script acepta `-ReadOnly` para analizar un informe ya generado sin volver a correr la herramienta.

## Reglas

- **El plan de pruebas está aprobado: no lo cambies.** Podés agregar tests extra (casos límite o mutantes vivos) con nombre `X-n`,
  e informarlos. Si un caso límite revela un requisito que falta o una regla nueva, no lo resuelvas: es un **BLOQUEO** (ver `.claude/skills/develop/tests-worker.md`).
- **Un test que nunca falló no demostró nada.** Por eso se escribe primero y se lo ve fallar (rojo); el mutation testing confirma que sigue
  detectando errores cuando el código ya existe.
- **Un test en rojo falla por la razón correcta:** la aserción o `no implementado`. Un error de sintaxis, de import o de datos no es rojo: es un test roto.
- **Los tests no se acomodan al código.** Si el código no los pasa, se corrige el código; si el test está mal, lo decide la persona.
- **Cobertura alta no es calidad:** dice qué código se ejecutó, no qué se verificó. El mutation score es la medida principal.
- **Umbrales** (en `testing.config.json`): mutation score ≥ 70% en el código del cambio, ramas ≥ 75%, líneas ≥ 80%.
  Si no llegás, explicá por qué en la evidencia; la validación lo marcará para revisión humana.
- No toques tests ajenos al cambio, salvo los "Tests existentes afectados" del análisis de impacto.
- Commits de tests siempre con `test(`: la validación rechaza un cambio de test en otro tipo de commit.

## Evidencia (etapas 4 y 8)

En la sección "Evidencia de pruebas" de la SPEC:

1. **Rojo:** escenario → test → con qué falla (o `pasa: protege el prototipo` para un test `screen`).
2. **Verde:** escenario → test → resultado → ejecución.
3. Una línea `Cobertura: líneas N% · ramas N%`.
4. Una línea `Mutation score: N% (umbral N%)` y la lista de mutantes vivos con su justificación, si quedó alguno.

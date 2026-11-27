---
name: testing
description: Guía para diseñar, implementar, ejecutar y mejorar los tests de un cambio, y demostrar que son efectivos con mutation testing y cobertura. La usa el agente desarrollador en todos los cambios. Para la validación independiente antes del PR está validar-tests.
---

# Testing: producir tests que detectan errores

Esta skill ayuda a **producir** tests de calidad. Quien los **certifica** es otra skill, `validar-tests`, que corre aparte.
Los comandos de cada herramienta están en `testing.config.json` (raíz del repo).

## Etapas

| # | Etapa | Qué hacés | Herramienta |
| --- | --- | --- | --- |
| 1 | Analizar | Leé la SPEC: criterios `CA-n`, plan de pruebas (`E-n`), oráculos, reglas `R-xx` y riesgos | SPEC, `buscar-conocimiento` |
| 2 | Diseñar | Por escenario, elegí el tipo de test y los datos. Buscá casos límite que el plan no tenga | [testing-strategy](references/testing-strategy.md) |
| 3 | Implementar | Un test (o más) por escenario, con `E-n` y `R-xx` en el nombre; aserciones sobre el resultado esperado | [test-quality](references/test-quality.md) |
| 4 | Ejecutar | Corré los tests y analizá cada falla: ¿error del código o del test? | `scripts/run-tests.ps1` |
| 5 | Mutar | Corré mutation testing sobre el código que cambiaste | `scripts/run-mutation.ps1` |
| 6 | Mejorar | Por cada mutante vivo: agregá o fortalecé un test, o justificá que es equivalente | [test-quality](references/test-quality.md) |
| 7 | Informar | Completá "Evidencia de pruebas" de la SPEC: tabla por escenario, cobertura y mutation score | `scripts/coverage-report.ps1` |

```powershell
pwsh -NoProfile -File .claude/skills/testing/scripts/run-tests.ps1
pwsh -NoProfile -File .claude/skills/testing/scripts/coverage-report.ps1
pwsh -NoProfile -File .claude/skills/testing/scripts/run-mutation.ps1
```

Cada script acepta `-SoloLeer` para analizar un informe ya generado sin volver a correr la herramienta.

## Reglas

- **El plan de pruebas está aprobado: no lo cambies.** Podés agregar tests extra (casos límite que encontraste) con nombre `X-n`,
  e informarlos. Si un caso límite revela un requisito que falta o una regla nueva, no lo resuelvas: es un **BLOQUEO** (ver el agente `desarrollador`).
- **Un test que nunca falló no demostró nada.** Antes de darlo por bueno, verificá que falla si rompés el código (el mutation testing lo hace por vos).
- **Cobertura alta no es calidad:** dice qué código se ejecutó, no qué se verificó. El mutation score es la medida principal.
- **Umbrales** (en `testing.config.json`): mutation score ≥ 70% en el código del cambio, ramas ≥ 75%, líneas ≥ 80%.
  Si no llegás, explicá por qué en la evidencia; la validación lo marcará para revisión humana.
- No toques tests ajenos al cambio salvo para arreglar uno roto por tu cambio, y decilo.

## Evidencia (etapa 7)

En la sección "Evidencia de pruebas" de la SPEC:

1. La tabla por escenario (escenario → test → resultado → ejecución).
2. Una línea `Cobertura: líneas N% · ramas N%`.
3. Una línea `Mutation score: N% (umbral N%)` y la lista de mutantes vivos con su justificación, si quedó alguno.

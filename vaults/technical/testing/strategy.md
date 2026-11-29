---
titulo: Estrategia de testing
tipo: testing
area: proyecto
tags: [technical, testing]
actualizado: 2026-11-29
responsable: Andrés
relacionados:
  - "[[risks]]"
  - "[[golden-set]]"
  - "[[0007-spec-wiki-agents-flow]]"
---

# Estrategia de testing

El riesgo principal es **dar una recomendación equivocada** a alguien que va a gastar mucho dinero.
Por eso el foco está en el motor de cálculo, los datos y la explicación.

## Niveles

| Nivel | Qué se prueba | Técnica |
| --- | --- | --- |
| Unitario | Cada regla R-01 a R-13 | TDD; valores esperados calculados a mano |
| Propiedades | Invariantes del cálculo | Property-based (Hypothesis / fast-check) |
| Casos de negocio | Perfiles completos de punta a punta | Golden set ([[golden-set]]) |
| Datos | Que [current-values (business)](obsidian://open?vault=business&file=data%2Fcurrent-values) esté completo, con fuente y no vencido | Test de datos en CI |
| Explicación (LLM) | Que la explicación no invente números ni contradiga el cálculo | Evals (faithfulness) |
| Base de conocimiento | Que un agente encuentre el archivo correcto | Preguntas de prueba ([[golden-set]]) |
| Pantallas | Cada estado de pantalla muestra lo aprobado | Tests `screen` con los datos de `states.ts` |
| Uso real | Que una persona nueva entienda la web y logre su objetivo | Dogfooder con IA, exploratorio, no bloquea ([[0016-ai-dogfooder]]) |

## Propiedades que siempre se cumplen

- Más km/año → el costo por km del eléctrico pesa más: el ahorro anual vs nafta nunca baja.
- Subir el precio de la nafta nunca empeora el resultado del eléctrico.
- Subir la tarifa eléctrica nunca mejora el resultado del eléctrico.
- Con `%_casa = 0` el costo del eléctrico es mayor o igual que con `%_casa = 1` (si la carga pública es más cara).
- El TCO nunca es negativo.

## Cómo se prueba cada cambio

Cada cambio funcional se prueba en cuatro momentos, y cada uno lo hace una skill:

| Momento | Qué pasa | Skill |
| --- | --- | --- |
| Plan de pruebas | La SPEC define los escenarios `E-n` (tipo, datos, resultado esperado y oráculo) antes de desarrollar | `specify` |
| Tests en rojo | Un trabajo escribe los tests antes del código y comprueba que fallen ([[0014-tdd-separate-test-author]]) | `develop` y `testing` |
| Verde y mutación | Otro trabajo implementa hasta que pasan; después se mide mutation score y cobertura (umbrales en `testing.config.json`) | `develop` y `testing` |
| Validación | Quien no escribió los tests comprueba que cubren el plan; el veredicto `requiere-revision` lo decide una persona | `validate-tests` |

El resultado queda en la "Evidencia de pruebas" de la SPEC, en el PR y en `specs/validations/SPEC-NNN.md`.
`spec.ps1 validate` (que corre en CI) da error si una SPEC `implementada` o `archivada` no tiene evidencia de cada escenario
y un informe de validación aprobado.

## En CI

Hoy (`.github/workflows/ci.yml`): validación de las SPEC (estructura, plan de pruebas, evidencia y trazabilidad) y enlaces de la wiki.
Cuando haya código:

1. Tests unitarios y de propiedades en cada push.
2. Golden set de negocio en cada push (regresión).
3. Integración y E2E antes de mergear.
4. Chequeo de datos vencidos o `por-revalidar` (aviso).
5. Mutation testing semanal sobre el motor de cálculo.
6. Revisión de Claude en cada PR (comentario, no bloquea; [[0015-pr-review-and-spec-lifecycle]]).
7. Dogfooding en cada PR, a diario y después de cada deploy a producción (no bloquea; [[0016-ai-dogfooder]]).

## Relacionado en la vault business

- [calculation-rules (business)](obsidian://open?vault=business&file=calculation-rules)

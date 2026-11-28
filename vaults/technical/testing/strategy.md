---
titulo: Estrategia de testing
tipo: testing
area: proyecto
tags: [technical, testing]
actualizado: 2026-11-27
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

## Testing en el flujo de trabajo

**Regla: un cambio funcional no está terminado porque el código funcione; tiene que haber evidencia de que cada escenario relevante se probó.**

1. **SPEC aprobada** (skill `specify`): objetivo, alcance y criterios `CA-n`.
2. **Plan de pruebas** (la estrategia de tests del cambio), en la misma SPEC, al terminar el diseño y antes de desarrollar:
   análisis de impacto (partes que toca, tests existentes afectados, tipos de test nuevos) y escenarios `E-n` con tipo
   (`unit`, `integration`, `screen`, `e2e`, `regression`), datos, resultado esperado, oráculo, casos límite y riesgos;
   cada criterio tiene al menos un escenario. La persona lo aprueba junto con la SPEC.
3. **Desarrollo con TDD** (skill `develop`, [[0014-tdd-separate-test-author]]): un trabajo de tests escribe un test automatizado
   por escenario **antes del código**, con su ID en el nombre (`test_E3_R12_...`), y comprueba que falle (rojo). Otro trabajo implementa
   hasta que pasan (verde) sin tocar los tests. Después, el trabajo de tests corre mutation testing y cobertura, y mejora los tests que no detectan errores.
   Umbrales en `testing.config.json`: mutation score ≥ 70% en el código del cambio, ramas ≥ 75%, líneas ≥ 80%.
4. **Validación independiente** (skill `validate-tests`): quien escribe los tests no los certifica. Comprueba trazabilidad
   (cada escenario tiene tests), aserciones (comprueban el resultado esperado, no solo que corre), oráculos (de dónde sale el resultado esperado),
   ejecución y calidad (cobertura y mutation score en la evidencia). Veredicto: `aprobado`, `rechazado` o `requiere-revision` (lo decide una persona), con evidencia por escenario.
5. **CI**: unit, integración, E2E y regresión según corresponda, más la parte automática de la validación.
6. **Revisión**: el PR muestra la tabla de evidencia. `spec.ps1` no deja pasar la SPEC a `implementada` sin evidencia de cada escenario
   y sin un informe de validación aprobado (o firmado por una persona).

## Dónde vive cada cosa (sin duplicar)

| Elemento | Ubicación |
| --- | --- |
| Estrategia general de testing | Esta nota |
| Riesgos generales | [[risks]] |
| Casos de negocio y preguntas de la base | [[golden-set]] |
| Casos de prueba de un cambio | "Plan de pruebas" de su SPEC (`specs/`) |
| Tests automatizados | En el repositorio, junto al código |
| Resultados de ejecución | CI, PR y "Evidencia de pruebas" de la SPEC |
| Informe de validación de tests | `specs/validations/SPEC-NNN.md` |
| Decisiones importantes de testing | ADR en `decisions/` |

La wiki explica **cómo** se prueba el sistema; los tests automatizados son la **evidencia ejecutable**; la SPEC define **qué** debía verificarse en cada cambio.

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

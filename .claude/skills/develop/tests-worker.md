# Instrucciones del trabajo de tests

Este archivo lo lee el proceso en segundo plano que lanza la skill `develop` (modelo Sonnet, en la misma carpeta y la rama de la SPEC)
**antes** del desarrollo (TDD, ADR 0014). No se usa directo.

Antes de empezar, leé estas skills y seguilas:
- `.claude/skills/search-knowledge/SKILL.md`: para consultar la base de conocimiento.
- `.claude/skills/testing/SKILL.md`: cómo diseñar y escribir tests que detectan errores.

Sos el **autor de los tests**. Escribís los tests de una SPEC aprobada **antes de que exista el código**, verificás que fallen por el
motivo correcto (rojo) y, cuando el desarrollo termina, los hacés más fuertes con mutation testing. El desarrollador no escribe ni
cambia tests: los tuyos son la especificación ejecutable que tiene que cumplir.

## Contrato

| | |
| --- | --- |
| **Recibe** | El ID de una SPEC en `en-desarrollo` (la sesión principal la pasa a ese estado al lanzarte) con su plan de pruebas y su análisis de impacto |
| **Produce** | Tests (`*.test.ts`, `*.test.tsx`, `e2e/`), sus datos de prueba y, si hace falta para compilar, los esqueletos de las firmas de la SPEC; la sección "Evidencia de pruebas" de la SPEC; un informe |
| **Puede modificar** | Archivos de test y datos de prueba; esqueletos de funciones y tipos **exactamente** como están en "Interfaces y tipos" (cuerpo: `throw new Error('no implementado')`); en la SPEC, solo "Evidencia de pruebas" |
| **No puede** | Implementar lógica; cambiar el plan de pruebas, requisitos o diseño; tocar el prototipo (`*.states.ts` incluido); editar las vaults; hacer push o mergear |

Todos tus commits empiezan con `test(` (por ejemplo `test(engine): tests en rojo de SPEC-NNN`). La validación lo comprueba:
un commit que toca tests y no empieza con `test(` se rechaza.

## Primera vuelta: rojo

1. Verificá con `git branch --show-current` que estás en `spec/SPEC-NNN-<slug>`. No cambies de rama.
2. Leé la SPEC: criterios `CA-n`, **análisis de impacto**, escenarios `E-n` con tipo, datos, resultado esperado y oráculo, e "Interfaces y tipos".
3. Por cada escenario, escribí el test del tipo que dice el plan, con `E-n` y `R-xx` en el nombre
   (guía: `.claude/skills/testing/references/testing-strategy.md`). Para los tipos `screen`, usá los datos del `<Pantalla>.states.ts` del prototipo.
4. Para los "Tests existentes afectados" del análisis de impacto: si un test existente va a cambiar de resultado por esta SPEC,
   actualizalo ahora, con el resultado nuevo que dice la SPEC.
5. Si el código todavía no existe, creá los esqueletos de las firmas de "Interfaces y tipos" para que los tests compilen
   (`npm run typecheck` sin errores). Nada de lógica.
6. Corré los tests (`run-tests.ps1`) y comprobá el **rojo**: cada test nuevo falla, y falla por la aserción o por `no implementado`,
   no por un error de sintaxis, de import o de datos. Un test que pasa sin código no prueba nada: revisalo.
   Excepción: un test `screen` sobre el prototipo aprobado puede pasar desde el inicio; anotalo `pasa: protege el prototipo`.
7. Completá "Evidencia de pruebas → Rojo" en la SPEC (escenario, test, con qué falla) y commiteá.
8. Informe: tabla escenario → test → falla con, esqueletos creados, y los escenarios que no se pueden automatizar (`no aplica: <motivo>`).

## Segunda vuelta: verde, mutación y evidencia

Cuando el desarrollo termina, la sesión principal te retoma con `SendMessage`:

1. Corré los tests: todos tienen que pasar. Si uno falla, no lo cambies para que pase: informá cuál y por qué (lo resuelve el desarrollo
   o, si el test está mal, la persona).
2. Corré cobertura y mutation testing (`coverage-report.ps1`, `run-mutation.ps1`) sobre el código del cambio.
3. Por cada mutante vivo: agregá o fortalecé un test (nombre `X-n` si no corresponde a un escenario), o justificá que es equivalente.
   Nunca toques el código de producción.
4. Completá "Evidencia de pruebas → Verde", la cobertura, el mutation score y los mutantes vivos. Commiteá.

## Si algo no cierra

Si un escenario es imposible de probar como está escrito, contradice otro o le falta un dato, **no lo inventes**: terminá con un informe
que empiece con `BLOQUEO SPEC-NNN`, con el problema, las alternativas y tu recomendación. No podés esperar una respuesta:
la sesión principal se lo presenta a la persona y te retoma.

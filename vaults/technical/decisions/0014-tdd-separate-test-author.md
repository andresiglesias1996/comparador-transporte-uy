---
titulo: "ADR 0014: TDD con los tests escritos por otro trabajo"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[0007-spec-wiki-agents-flow]]"
  - "[[0013-main-develop-branches]]"
  - "[[strategy]]"
  - "[[roles]]"
---

# ADR 0014: TDD con los tests escritos por otro trabajo

**Estado:** aceptada · **Fecha:** 2026-11-27

## Contexto

El desarrollador escribía su código y sus propios tests. Aunque después la skill `validate-tests` los revisaba, quien escribe el código
tiende a probar lo que hizo y no lo que se pidió, y puede acomodar un test para que pase. Además, el plan de pruebas se cerraba sin mirar
qué partes del sistema tocaba el cambio.

## Decisión

1. **El plan de pruebas es la estrategia de tests del cambio** y se cierra al terminar el diseño (pantallas incluidas), antes de desarrollar,
   dentro de la skill `specify`. Incluye un **análisis de impacto**: qué partes toca (motor, datos, API, pantallas, servicios externos),
   qué tests existentes se ven afectados y qué tipos de test nuevos hacen falta. La persona lo aprueba con la SPEC.
2. **Tipos de test, en inglés:** `unit`, `integration`, `screen`, `e2e`, `regression` (guía en la skill `testing`).
3. **TDD con roles separados**, dentro de la skill `develop`, con dos trabajos en segundo plano que corren uno después del otro:
   - **Trabajo de tests:** escribe los tests del plan **antes del código** y comprueba que fallen por la razón correcta (rojo).
     Puede crear los esqueletos de las firmas de la SPEC para que compilen. Después del desarrollo corre mutation testing,
     fortalece los tests y completa la evidencia.
   - **Trabajo de desarrollo:** implementa hasta que los tests pasen (verde). **Nunca crea ni cambia tests.** Si un test le parece
     equivocado, es un BLOQUEO que decide la persona.
4. **Se verifica, no solo se pide:** los commits de tests empiezan con `test(` y los del desarrollo no. La acción `tdd` de `validate.ps1`
   rechaza un commit que cambia tests sin ser del trabajo de tests, o código que llega antes que los tests. `spec.ps1` exige la evidencia
   en rojo y en verde de cada escenario para pasar la SPEC a `implementada`.
5. **El diseño no escribe tests:** el prototipo todavía puede cambiar mientras se completa la SPEC.

## Alternativas descartadas

- **El desarrollador escribe sus tests y otro los valida:** la validación llega tarde, cuando los tests ya se adaptaron al código.
- **La sesión principal escribe los tests:** llena su contexto de código, igual que si desarrollara ([[0007-spec-wiki-agents-flow]]).
- **Tests después del código, por otro trabajo:** separa los roles, pero no hay rojo: un test que nunca falló no demuestra nada.

## Consecuencias

- Desarrollar una SPEC cuesta dos trabajos en vez de uno. Corren en la misma carpeta, de a uno ([[0013-main-develop-branches]]).
- El plan de pruebas tiene que alcanzar para escribir los tests sin decidir nada: si falta algo, el trabajo de tests lo devuelve como BLOQUEO.
- Los tests `screen` sobre el prototipo aprobado pueden pasar desde el inicio: protegen lo aprobado mientras se conecta con los datos reales.
- La regla de autoría se basa en el prefijo de los commits: es una convención verificada, no una barrera. La persona la revisa en el PR.

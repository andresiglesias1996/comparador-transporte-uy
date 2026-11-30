---
id: SPEC-000
titulo: Título corto del cambio
issue: "#0"
estado: borrador          # borrador → en-revision → aprobada → en-desarrollo → implementada → archivada
creada: AAAA-MM-DD
aprobada_por: ""          # solo una persona; un agente nunca completa este campo
aprobada_el: ""
pr: ""
---

# SPEC-000: Título corto del cambio

> **SPEC viva solo mientras dura su PR** (ADR 0015): se escribe por versiones, se aprueba y se ajusta en el PR si hace falta
> (registrándolo en "Cambios durante el desarrollo"). Al mergear, la documentación la cierra y la archiva: desde ahí es registro histórico
> y no se edita. Lo que el sistema hace hoy está en las vaults.

## Contexto

Qué problema resuelve y por qué ahora. Enlazá el issue y las notas de las vaults (`vaults/business/...`, `vaults/technical/...`).

## Requisitos

1. El sistema debe…

## Fuera de alcance

- …

## Diseño

Diseño técnico **a nivel de código**: las decisiones quedan tomadas acá, el desarrollador implementa.
Si al desarrollar falta una decisión, no la inventa: es un BLOQUEO. Una decisión de arquitectura nueva va además como ADR en `vaults/technical/decisions/`.

### Archivos

| Acción | Ruta | Responsabilidad |
| --- | --- | --- |
| crear · modificar · borrar | `apps/... o packages/...` | |

### Interfaces y tipos

Tipos, firmas de funciones exportadas y contratos de la API (rutas, entrada, salida, códigos de error).

```ts
// export interface ...
// export function ...(...): ...
```

### Flujo de datos

Quién llama a quién y qué datos pasan, en pasos numerados.

### Errores y casos borde

| Situación | Comportamiento esperado |
| --- | --- |
| | |

### Dependencias

Dependencias nuevas (paquete, versión, para qué y por qué esa) o "Ninguna". El desarrollador no agrega otras.

### Decisiones de implementación

| Decisión | Elegido | Por qué |
| --- | --- | --- |
| | | |

### Orden de implementación

1. Primer paso, que deja algo verificable.

## Pantallas

Obligatoria si el cambio crea o cambia pantallas de producto (`apps/web/src/screens/`); si no, escribí "No aplica: <motivo>". El brief va en la versión 1 de la SPEC; el resto lo completa
la skill `design-screens` (ADR 0012) a partir de esa versión: alternativas que difieren en la forma de hacer la tarea y al final la elegida,
como prototipo React con componentes shadcn/ui y un archivo de datos de ejemplo por estado, visto en la galería de prototipos (ADR 0011). Todas respetan la nota `ui-design`.
El desarrollo conecta el prototipo elegido con los datos reales sin cambiar estructura, estados ni textos; si algo no se puede, es un BLOQUEO.

### Brief

Lo que **no cambia** entre alternativas; así son comparables.

- **Historia de usuario:** Como … quiero … para …
- **Qué hace la persona:** …
- **Qué tiene que ver:** …
- **Datos disponibles:** …
- **Capacidades requeridas:** …
- **Criterios de éxito:**
  - CE-1: …

### Alternativas

Difieren en arquitectura, jerarquía, navegación, interacción y densidad; nunca en colores ni estilo.
Sus prototipos son de prueba y no se commitean: esta tabla es el único registro de las descartadas.

| Alternativa | Arquitectura | Jerarquía | Navegación | Interacción | Densidad |
| --- | --- | --- | --- | --- | --- |
| A | | | | | |
| B | | | | | |

Evaluación contra los criterios de éxito (cumple / parcial / no, con el motivo):

| Criterio | A | B |
| --- | --- | --- |
| CE-1 | | |

### Elegida

- **Alternativa:** …
- **Por qué:** …
- **Patrones que pasan a `ui-design`:** … (o "Ninguno")
- **Cambios a la SPEC al ver las pantallas:** qué se agregó, quitó o corrigió (requisitos, `CA-n`, brief, datos) … (o "Ninguno")

### Pantallas de la alternativa elegida

| Pantalla | Prototipo | Estados (uno por entrada de `states.ts`) | Componentes |
| --- | --- | --- | --- |
| | | | |

Textos clave:

| Dónde | Texto |
| --- | --- |
| | |

## Alternativas evaluadas

| Alternativa | A favor | En contra | Elegida |
| --- | --- | --- | --- |
| | | | |

## Criterios de aceptación

- [ ] CA-1: Verificable y concreto (con datos de ejemplo y resultado esperado).

## Plan de pruebas

Es la estrategia de tests del cambio. Se cierra **al terminar el diseño** (pantallas incluidas), antes de desarrollar, y lo aprueba
la persona junto con la SPEC. Con este plan, el trabajo de tests escribe los tests **antes** del código (TDD, ADR 0014).

### Análisis de impacto

Qué partes toca el cambio, qué tests existentes se ven afectados y qué tipos de test nuevos hacen falta
(guía de tipos: `.claude/skills/testing/references/testing-strategy.md`). Las partes que no toca: "No aplica".

| Parte | Qué cambia | Tests existentes afectados | Tests nuevos (tipo) |
| --- | --- | --- | --- |
| Motor (`packages/engine`) | | | |
| Datos (`packages/data`) | | | |
| API (`apps/api`) | | | |
| Pantallas (`apps/web`) | | | |
| Servicios externos | | | |

### Escenarios

Cada criterio `CA-n` tiene al menos un escenario; cada estado de pantalla y cada `CE-n` automatizable, también.
Incluí casos límite y los riesgos del cambio (ver `vaults/technical/testing/risks.md`).
**Tipo:** `unit`, `integration`, `screen`, `e2e` o `regression`; o, si no hay comportamiento que probar, `ci` (lo verifica un check del CI: en "Datos de entrada", su nombre exacto entre backticks, por ejemplo job `Lint`) o `manual` (lo verifica y firma una persona). Un test solo va si prueba comportamiento.
**Oráculo:** de dónde sale el resultado esperado (cálculo a mano con la regla `R-xx`, valor de `current-values` con su `F-xx`, caso del golden set). Sin oráculo, la validación pide revisión humana.

| ID | Escenario | Tipo | Datos de entrada | Resultado esperado | Cubre | Oráculo |
| --- | --- | --- | --- | --- | --- | --- |
| E-1 | | unit · integration · screen · e2e · regression | | | CA-1, R-xx | |

### Medidas de calidad

Se decide al diseñar (guía: `.claude/skills/testing/references/testing-strategy.md`). Dejá una de las dos líneas:

Mutation testing: aplica (alcance: …)
Mutation testing: no aplica: <motivo>

## Riesgos

- …

## Notas de la wiki afectadas

Notas que probablemente cambien cuando esto se implemente (las actualiza la Action de documentación al mergear):

- `vaults/business/...`
- `vaults/technical/...`

## Cambios durante el desarrollo

Cuando la SPEC aprobada resulta no viable o aparece una regla de negocio nueva. El desarrollo se detiene hasta que una persona decide;
la SPEC se actualiza y se vuelve a aprobar antes de continuar.

| # | Problema | Alternativas | Decisión | Aprobado por |
| --- | --- | --- | --- | --- |

## Evidencia de pruebas

La completa el trabajo de tests (skill `develop`, ADR 0014): un renglón por escenario del plan en cada tabla.
Un cambio no está terminado porque el código funcione: tiene que haber evidencia de que cada escenario se probó.

### Rojo (antes de implementar)

Cada test escrito antes del código y por qué falla. Un test `screen` sobre el prototipo aprobado puede pasar desde el inicio:
se anota `pasa: protege el prototipo`.

| Escenario | Test automatizado | Falla con |
| --- | --- | --- |

### Verde (después de implementar)

| Escenario | Test automatizado | Resultado | Ejecución |
| --- | --- | --- | --- |

Resultado: `pasa` o `no aplica: <motivo>` (el motivo lo aprueba la persona al revisar el PR). Ejecución: comando local o enlace al CI.

Cobertura: líneas N% · ramas N%
Mutation score: N% (umbral N%) · o `no aplica (<motivo del plan>)`

Mutantes vivos y su justificación (o "Ninguno"):

## Desviaciones

Completa el desarrollo: diferencias menores de implementación que no cambian requisitos, diseño, criterios ni reglas
(esas van en "Cambios durante el desarrollo"). "Ninguna" si no hubo.

## Cierre

Completa la documentación (skill `document-changes`): diferencias con la SPEC y contradicciones encontradas.

### Trazabilidad

| Elemento | Referencia |
| --- | --- |
| Issue | #0 |
| SPEC | SPEC-000 |
| PR de implementación | |
| PR de documentación | |
| Tests | |
| Validación de tests | specs/validations/SPEC-000.md |
| ADR | |
| Páginas de la wiki modificadas | |

Lo que no corresponde se marca "No aplica" (no se deja vacío).

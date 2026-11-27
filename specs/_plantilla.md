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

## Contexto

Qué problema resuelve y por qué ahora. Enlazá el issue y las notas de las vaults (`vaults/negocio/...`, `vaults/tecnica/...`).

## Requisitos

1. El sistema debe…

## Fuera de alcance

- …

## Diseño

Cómo se va a resolver: módulos, datos, flujo. Si hay una decisión nueva, se registra como ADR en `vaults/tecnica/decisiones/`.

## Alternativas evaluadas

| Alternativa | A favor | En contra | Elegida |
| --- | --- | --- | --- |
| | | | |

## Criterios de aceptación

- [ ] CA-1: Verificable y concreto (con datos de ejemplo y resultado esperado).

## Plan de pruebas

Se define **antes** de desarrollar y lo aprueba la persona junto con la SPEC. Cada criterio `CA-n` tiene al menos un escenario.
Incluí casos límite y los riesgos del cambio (ver `vaults/tecnica/testing/riesgos.md`).
**Oráculo:** de dónde sale el resultado esperado (cálculo a mano con la regla `R-xx`, valor de `valores-actuales` con su `F-xx`, caso del golden set). Sin oráculo, la validación pide revisión humana.

| ID | Escenario | Tipo | Datos de entrada | Resultado esperado | Cubre | Oráculo |
| --- | --- | --- | --- | --- | --- | --- |
| E-1 | | unit · integración · E2E · regresión | | | CA-1, R-xx | |

## Riesgos

- …

## Notas de la wiki afectadas

Notas que probablemente cambien cuando esto se implemente (las actualiza la Action de documentación al mergear):

- `vaults/negocio/...`
- `vaults/tecnica/...`

## Cambios durante el desarrollo

Cuando la SPEC aprobada resulta no viable o aparece una regla de negocio nueva. El desarrollo se detiene hasta que una persona decide;
la SPEC se actualiza y se vuelve a aprobar antes de continuar.

| # | Problema | Alternativas | Decisión | Aprobado por |
| --- | --- | --- | --- | --- |

## Evidencia de pruebas

Completa el agente desarrollador: un renglón por escenario del plan. Un cambio no está terminado porque el código funcione:
tiene que haber evidencia de que cada escenario se probó.

| Escenario | Test automatizado | Resultado | Ejecución |
| --- | --- | --- | --- |

Resultado: `pasa` o `no aplica: <motivo>` (el motivo lo aprueba la persona al revisar el PR). Ejecución: comando local o enlace al CI.

Cobertura: líneas N% · ramas N%
Mutation score: N% (umbral N%)

Mutantes vivos y su justificación (o "Ninguno"):

## Desviaciones

Completa el agente desarrollador: diferencias menores de implementación que no cambian requisitos, diseño, criterios ni reglas
(esas van en "Cambios durante el desarrollo"). "Ninguna" si no hubo.

## Cierre

Completa la documentación (skill `documentar-cambios`): diferencias con la SPEC y contradicciones encontradas.

### Trazabilidad

| Elemento | Referencia |
| --- | --- |
| Issue | #0 |
| SPEC | SPEC-000 |
| PR de implementación | |
| PR de documentación | |
| Tests | |
| Validación de tests | specs/validaciones/SPEC-000.md |
| ADR | |
| Páginas de la wiki modificadas | |

Lo que no corresponde se marca "No aplica" (no se deja vacío).

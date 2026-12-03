## Qué cambia

<!-- Resumen en 2-3 líneas. -->

## Trazabilidad

- Issue: Closes #<!-- n --> <!-- en una fase de un cambio grande que no es la última: "Parte de #n" -->
- SPEC: SPEC-<!-- NNN --> <!-- y la fase, si es grande; o "No aplica" en un cambio chico -->
- ADR: <!-- o "No aplica" -->

## Evidencia de pruebas

Un renglón por escenario del plan de pruebas de la SPEC (en un cambio chico, por criterio del issue: el test, el check o la
verificación manual). Un cambio no está terminado sin evidencia de cada uno.

| Escenario | Test automatizado | Resultado | Ejecución |
| --- | --- | --- | --- |
| E-1 | | pasa | <!-- comando o enlace al CI --> |

## Desviaciones y cambios durante el desarrollo

<!-- "Ninguna" o el detalle, igual que en la SPEC. -->

## Cómo probarlo

<!-- Pasos para que quien revisa lo pruebe. -->

## Controles

Los checks obligatorios tienen que estar en verde (Gitleaks, actionlint, dependencias, CodeQL, Lint y Tests).
- [ ] No hay secretos en el diff (claves y tokens van en variables de entorno o secretos de GitHub).
- [ ] Si agrega dependencias, están justificadas.

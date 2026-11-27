## Qué cambia

<!-- Resumen en 2-3 líneas. -->

## Trazabilidad

- Issue: Refs #<!-- n --> <!-- en un PR de documentación: Closes #n -->
- SPEC: SPEC-<!-- NNN --> <!-- o "No aplica" -->
- ADR: <!-- o "No aplica" -->

## Evidencia de pruebas

Un renglón por escenario del plan de pruebas de la SPEC. Un cambio no está terminado sin evidencia de cada escenario.

| Escenario | Test automatizado | Resultado | Ejecución |
| --- | --- | --- | --- |
| E-1 | | pasa | <!-- comando o enlace al CI --> |

## Desviaciones y cambios durante el desarrollo

<!-- "Ninguna" o el detalle, igual que en la SPEC. -->

## Cómo probarlo

<!-- Pasos para que quien revisa lo pruebe. -->

## Controles

Los checks obligatorios tienen que estar en verde (Gitleaks, actionlint, dependencias, CodeQL, Lint, Tests, SPEC y wiki).
- [ ] No hay secretos en el diff (claves y tokens van en variables de entorno o secretos de GitHub).
- [ ] Si agrega dependencias, están justificadas.

---
id: SPEC-001
titulo: MVP que compara auto eléctrico y a nafta (nuevo y usado)
issue: "#40"
creada: 2026-12-01
---

# SPEC-001: MVP que compara auto eléctrico y a nafta (nuevo y usado)

## Problema

Una persona en Uruguay que piensa comprar un auto no tiene dónde comparar, con sus propios recorridos, cuánto le cuesta por mes un
auto eléctrico frente a uno a nafta, nuevo o usado. Las cuentas de energía, mantenimiento, patente, seguro e impuestos están
dispersas y cambian según el auto. La web todavía no muestra nada útil: este es su primer MVP, con foco en el auto eléctrico.

## Qué se investigó

- **Repo:** monorepo con `apps/web` (React 19 + Vite, solo una portada con título y versiones), `packages/engine` y
  `packages/data` (solo exportan su versión). Tests: `apps/web/test/build.test.ts` (E-6, build) y `e2e/home.e2e.ts` (E-8, portada).
- **Vaults:** vacías (solo la plantilla). No hay reglas de cálculo ni valores cargados.
- **Afuera:** pendiente.

## Preguntas abiertas

- Pendiente de la primera ronda con la persona.

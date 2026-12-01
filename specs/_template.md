---
id: SPEC-000
titulo: Título corto del cambio
issue: "#0"
creada: AAAA-MM-DD
---

# SPEC-000: Título corto del cambio

> Se escribe con la persona, por versiones, en la rama `spec/SPEC-NNN-<slug>`, y se enlaza en el issue.
> **Se aprueba con un comentario de una persona en el issue** (por ejemplo "Aprobada"). Si cambia después, se vuelve a aprobar ahí.
> Las secciones que no aplican se borran o dicen "No aplica". Lo que el sistema hace hoy está en las vaults.

## Contexto

Qué problema resuelve y por qué ahora. Notas de las vaults que lo explican.

## Qué se hace

1. El sistema debe…

**Fuera de alcance:** …

## Criterios de aceptación

- [ ] CA-1: verificable y concreto, con datos de ejemplo y resultado esperado.

## Diseño

Las decisiones que el desarrollo (un modelo más chico) no tiene que tomar: archivos a crear o cambiar, tipos y firmas exportadas,
flujo de datos, errores y casos borde, dependencias nuevas y por qué. Si al desarrollar falta una decisión, se para y se consulta.
Una decisión de arquitectura nueva va además como ADR en la vault técnica.

```ts
// export interface ...
// export function ...(...): ...
```

## Pantallas

Solo si cambia algo que la persona ve en la web (skill `design-screens`).

- **Brief:** historia de usuario, qué hace la persona, qué tiene que ver, datos disponibles y criterios de éxito (`CE-n`).
- **Alternativas:** cuáles se probaron y en qué difieren.
- **Elegida:** cuál, por qué y qué cambió en la SPEC al verla.

## Plan de pruebas

Los tests se escriben antes del código, a partir de esta tabla (guía de tipos: `.claude/skills/testing/references/testing-strategy.md`).
**Oráculo:** de dónde sale el resultado esperado (cálculo a mano con la regla `R-xx`, un valor de la vault business con su fuente, un caso del golden set).

| ID | Escenario | Tipo | Datos de entrada | Resultado esperado | Cubre | Oráculo |
| --- | --- | --- | --- | --- | --- | --- |
| E-1 | | unit · integration · screen · e2e · regression | | | CA-1 | |

Mutation testing: aplica (alcance: …) · o no aplica: <motivo>

## Riesgos

- …

## Cambios durante el desarrollo

Lo que cambió después de aprobada, decidido por la persona (y vuelto a aprobar en el issue si cambia el qué o el diseño). "Ninguno" si no hubo.

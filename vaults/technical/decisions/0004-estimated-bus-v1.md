---
titulo: "ADR 0004: Tiempo en ómnibus estimado en la versión 1"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[architecture]]"
  - "[[2026-11-25-public-transport-synthesis]]"
  - "[[0003-proposed-web-architecture]]"
---

# ADR 0004: Tiempo en ómnibus estimado en la versión 1

**Estado:** aceptada · **Fecha:** 2026-11-25

## Contexto

Montevideo no publica GTFS, el formato que usan los planificadores como OpenTripPlanner. Solo hay horarios teóricos
por parada en CSV, y paradas y recorridos por separado. No hay API pública de tiempo real y no se confirmó que Google
tenga cobertura de ómnibus en Uruguay ([[2026-11-25-public-transport-synthesis]]).

## Decisión

En la versión 1, el tiempo en ómnibus se **estima**: `distancia ÷ 16 km/h + espera` (regla R-12 de la vault business),
y la web aclara que es una estimación que no sabe si hay línea directa ni trasbordos.

## Próximos pasos

1. Probar con una consulta si Google Routes devuelve rutas de ómnibus para Montevideo, y cuánto cuesta. Si cubre, evaluarlo para la versión 2.
2. Generar un GTFS de Montevideo con los datos abiertos y usar OpenTripPlanner queda como proyecto aparte.

## Consecuencias

- La comparación del ómnibus es menos precisa que la de los otros medios; la web lo dice.
- No hace falta servidor ni servicio pago para el ómnibus en la versión 1.

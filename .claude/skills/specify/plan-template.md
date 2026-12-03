---
spec: SPEC-000
issue: "#0"
creado: AAAA-MM-DD
---

# Plan de trabajo: SPEC-000

> Solo para un cambio grande. Dice **en qué orden** se construye lo que la SPEC define: no agrega requisitos ni diseño. Se aprueba
> junto con la SPEC; si cambia, es otra versión y se vuelve a aprobar. Lo escribe el orquestador con la persona.

## Fases

Cada fase entrega algo que se puede probar por sí solo y termina en un PR (`Parte de #N`; el de la última fase, `Closes #N`).
Primero lo que destraba a las demás (datos, contratos) y después cortes que ya sirven a la persona.

| Fase | Qué entrega | Tareas | PR |
| --- | --- | --- | --- |
| F1 | | T1, T2 | Parte de #N |
| F2 | | T3 | Closes #N |

## Tareas

Cada tarea la hace un trabajo nuevo (tests en rojo y después desarrollo), con el contexto limpio, y termina en sus commits.

### T1: <qué entrega, en una línea>

- **Cubre:** CA-n, E-n (de la SPEC)
- **Parte de la SPEC:** sección de "Diseño técnico" o "Pantallas" que la gobierna
- **Toca:** archivos o partes (motor, datos, API, web)
- **Depende de:** ninguna | T-n
- **Se comprueba con:** el comando o el comportamiento observable que prueba que quedó bien
- **Falso verde** *(opcional)*: cómo podría parecer terminada sin estarlo, y el chequeo mínimo que lo detecta

## Cobertura

Cada criterio y cada escenario de la SPEC está en al menos una tarea.

| CA / E | Tarea |
| --- | --- |
| CA-1 | T1 |
| E-1 | T1 |

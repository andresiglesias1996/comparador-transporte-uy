---
titulo: "ADR 0012: Diseño de pantallas por brief y alternativas comparables"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-29
responsable: Andrés
relacionados:
  - "[[ui-design]]"
  - "[[0011-shadcn-tailwind-components]]"
  - "[[0007-spec-wiki-agents-flow]]"
---

# ADR 0012: Diseño de pantallas por brief y alternativas comparables

**Estado:** aceptada · **Fecha:** 2026-11-27

## Contexto

Con un solo prototipo por pantalla, la persona solo puede aprobarlo o pedir cambios: no ve otras formas de resolver la tarea.
Si se generan varias versiones sin reglas, terminan distintas en colores o estilo y no se pueden comparar con criterio.
Además, la aplicación tiene que converger a un estilo propio a medida que crece.

## Decisión

Cada pantalla se diseña en la skill `design-screens`, dentro de `specify`, **a partir de la versión 1 de la SPEC**: la SPEC se escribe con la persona
en versiones y no tiene que estar completa para ver pantallas. Al contrario: ver las pantallas es la forma más rápida de descubrir lo que
le falta (un dato, un estado, un requisito, un criterio). Pasos:

1. **Brief** acordado con la persona, que queda en la SPEC y **no cambia entre alternativas**: historia de usuario, qué hace la persona,
   qué tiene que ver, datos disponibles, capacidades requeridas y criterios de éxito (`CE-n`).
2. **2 o 3 alternativas** que difieren en cinco dimensiones, nunca en colores ni estilo:

   | Dimensión | Qué varía |
   | --- | --- |
   | Arquitectura | Tabla, tarjetas, bandeja, panel dividido, tablero, asistente |
   | Jerarquía | Qué información aparece primero |
   | Navegación | Filtros, pestañas, panel lateral, navegación contextual |
   | Interacción | Selección, búsqueda, agrupación, exploración |
   | Densidad | Compacta o progresiva |

3. **Un trabajo en segundo plano por alternativa, en paralelo** (Sonnet), en la misma copia del repo, cada uno en su carpeta
   `apps/web/src/screens/_alternatives/<pantalla>/<x>/`, con el mismo sistema de diseño y los mismos datos de ejemplo.
   **Las alternativas son diseños de prueba y nunca se commitean:** `_alternatives/` está en `.gitignore`.
4. **Comparación contra los criterios de éxito** del brief, con la persona, en la galería de prototipos (solo en desarrollo). Elige una o una mezcla, y el motivo queda en la SPEC.
5. **Lo que la persona descubre al verlas vuelve a la SPEC** (requisitos, `CA-n`, brief) y queda en "Cambios a la SPEC al ver las pantallas".
   Si cambia el brief, se ajusta la elegida o, si cambia la forma de la tarea, se generan alternativas nuevas.
   Recién con las pantallas conformes se completan el diseño técnico (las props de la elegida van a "Interfaces y tipos") y el plan de pruebas.
6. **Se promueve la elegida** a `apps/web/src/screens/<pantalla>/` y es lo único que se commitea; las demás se borran.
   La tabla de alternativas de la SPEC (dimensiones y evaluación) es el único registro de las descartadas.
7. **Los patrones de la elegida pasan a "Patrones establecidos"** de [[ui-design]] cuando la pantalla está implementada.
   Las alternativas siguientes parten de ahí: contradecir un patrón exige justificarlo. Así la aplicación converge.

`spec.ps1 validate` exige, si la SPEC crea o cambia pantallas de producto (`apps/web/src/screens/`): brief completo, al menos un `CE-n`, al menos 2 alternativas con las 5 dimensiones,
cada criterio evaluado en todas, una elegida con su motivo y su prototipo promovido con sus estados (`states.ts`).
Si solo toca otras partes de `apps/web/` (configuración, una página provisional, la galería), alcanza "No aplica: <motivo>"
(decidido el 2026-11-29, issue #26: el esqueleto y el sistema de diseño no pueden pasar por `design-screens`, que los necesita).

## Alternativas descartadas

- **Un solo prototipo por pantalla:** más barato, pero la persona no compara formas de hacer la tarea.
- **Alternativas libres (sin brief ni dimensiones):** varían en cosas que no importan (colores) y no se pueden evaluar con criterio.
- **Diseñarlas en la sesión principal:** llena el contexto de código; se descartó igual que con el desarrollo ([[0007-spec-wiki-agents-flow]]).

## Consecuencias

- Diseñar una pantalla cuesta 2 o 3 trabajos en vez de uno; se compensa porque la decisión queda justificada y no se rehace.
- El sistema de diseño ([[ui-design]]) es la única fuente del estilo; las alternativas no lo pueden tocar.
- La sección "Pantallas" de la plantilla de SPEC tiene Brief, Alternativas, Elegida y Pantallas de la alternativa elegida.
- Los criterios de éxito que se puedan automatizar suman escenarios al plan de pruebas.

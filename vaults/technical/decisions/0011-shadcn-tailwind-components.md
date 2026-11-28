---
titulo: "ADR 0011: shadcn/ui + Tailwind v4, Recharts y galería de prototipos"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[2026-11-27-ui-components-synthesis]]"
  - "[[0009-stack-react-fastify-vercel-neon]]"
  - "[[0010-typescript-eslint-prettier]]"
  - "[[ui-design]]"
---

# ADR 0011: shadcn/ui + Tailwind v4, Recharts y galería de prototipos

**Estado:** aceptada · **Fecha:** 2026-11-27

## Contexto

Para no diseñar cada elemento desde cero y que un agente pueda generar prototipos de pantallas en React, hace falta una biblioteca de
componentes compatible con React 19, Vite, TypeScript y Tailwind. Se compararon shadcn/ui, Astryx (Meta), HeroUI, Base UI y Mantine
([[2026-11-27-ui-components-synthesis]]).

## Decisión

| Pieza | Elegido |
| --- | --- |
| Componentes | **shadcn/ui** (los componentes se copian al repo, en `packages/ui`) |
| Estilos | **Tailwind v4** |
| Gráficos | **Recharts**, a través del componente Chart de shadcn (reemplaza a Chart.js) |
| Mapas | Leaflet (sin cambios) |
| Prototipos de pantallas | Componentes React con **un archivo de datos de ejemplo por estado** (`<Screen>.states.ts`), vistos en una **galería de prototipos** que solo existe en desarrollo (sin Storybook) |
| Tests de pantallas | Vitest + Testing Library: cada estado se renderiza y se verifica, con chequeo de accesibilidad (axe) |
| Herramientas para agentes | Servidor MCP oficial de shadcn y `llms.txt` |

## Por qué shadcn/ui

1. **Estable** y con releases frecuentes; Astryx está en beta 0.x y la 0.6.0 ya rompió código.
2. **Trae todo lo que necesita esta web, gratis y estable**, gráficos y tabla de datos incluidos. Los gráficos de Astryx solo están en canary;
   en HeroUI los gráficos y la tabla avanzada son pagos; Base UI no trae ninguno de los dos; Mantine no usa Tailwind.
3. **Hecha sobre Tailwind v4:** un solo sistema de estilos (Astryx usa StyleX por dentro y hay que ordenar capas de CSS).
4. **El código queda en el repo:** los agentes lo leen y lo ajustan directamente.

## Alternativas descartadas

- **Astryx (Meta):** más componentes, temas listos y una CLI que escribe la guía en AGENTS.md, pero en beta y sin gráficos estables.
  **Se revisa cuando salga la 1.0** (pendiente técnico T12).
- **HeroUI v3:** gráficos y tabla avanzada pagos; reescritura reciente con cambios incompatibles.
- **Base UI:** primitivas sin estilos, estables, pero sin tabla ni gráficos.
- **Mantine:** completa, pero con su propio sistema de estilos en lugar de Tailwind.

## Consecuencias

- `packages/ui` contiene los componentes de shadcn y los propios (tarjeta de medio, tabla comparativa, etiqueta de verificación),
  y la galería de prototipos (`apps/web/src/screens/_gallery/`, ruta `/galeria` solo con el servidor de desarrollo de Vite).
  Lo arma la SPEC del sistema de diseño (backlog, issue 8).
- En el monorepo hay que declarar `@source` de Tailwind para que detecte las clases de todos los paquetes.
- La skill `design-screens` genera prototipos React con sus estados, no maquetas HTML (cómo se eligen: [[0012-screen-design-by-alternatives]]); el desarrollo conecta el prototipo aprobado con los datos reales.
- Cada estado de pantalla es una entrada de `<Screen>.states.ts`: la galería la muestra y el test `screen` la verifica (lo escribe el trabajo de tests antes del código, no el diseño; ADR 0014).
- **Sin Storybook** (decidido el 2026-11-27): Storybook sirve para catalogar componentes sueltos, y acá lo que se diseña, se compara
  y se aprueba son pantallas completas. Los componentes de `packages/ui` son de shadcn o pocos propios, y se ven en uso dentro de las pantallas.
  La galería muestra las pantallas con sus estados sin sumar otra herramienta, su configuración ni sus dependencias.
  Los mismos datos de ejemplo sirven para la galería y para los tests.
- La configuración del MCP de shadcn y las versiones exactas se verifican al instalar, en la SPEC del sistema de diseño.
- El cambio de Chart.js a Recharts actualiza la arquitectura y las dependencias de la ADR 0010.

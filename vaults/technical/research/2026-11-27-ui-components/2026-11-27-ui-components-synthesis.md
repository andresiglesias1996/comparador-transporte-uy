---
titulo: "Biblioteca de componentes React: síntesis"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[2026-11-27-ui-components-official]]"
  - "[[2026-11-27-ui-components-data]]"
  - "[[2026-11-27-ui-components-practice]]"
  - "[[ui-design]]"
  - "[[0009-stack-react-fastify-vercel-neon]]"
---

# Biblioteca de componentes React: síntesis

**shadcn/ui es la que mejor encaja**: es la única de las cinco que trae, gratis y estable, todo lo que necesita esta web
(formulario, **tabla de datos**, tarjeta, diálogo, toast, tabs y **gráficos**) sobre **Tailwind v4 y React 19**, con guía oficial para Vite,
**servidor MCP y llms.txt** para agentes, y los componentes copiados al repo. **Astryx** (Meta) es prometedora pero está en **beta 0.x**
con cambios incompatibles y gráficos solo en canary. HeroUI cobra los gráficos y la tabla avanzada; Base UI no trae tabla ni gráficos;
Mantine no usa Tailwind.

Notas de los investigadores: [[2026-11-27-ui-components-official]] · [[2026-11-27-ui-components-data]] · [[2026-11-27-ui-components-practice]]

## Comparación

| | shadcn/ui | Astryx (Meta) | HeroUI v3 | Base UI | Mantine |
| --- | --- | --- | --- | --- | --- |
| Estado | Estable, releases frecuentes (≥36 entre jul. y nov. 2026) | **Beta 0.x**; la 0.6.0 rompió API | v3 reescrita (mar. 2026), cambios incompatibles en 3.0.5 y 3.2.0 | Estable (v1.0 dic. 2025, hoy 1.9.0) | Estable (9.8.x) |
| Tailwind v4 | **Nativo** | Convive (StyleX adentro; ordenar `@layer`) | Obligatorio | Sin estilos: se estiliza con Tailwind | No (usa PostCSS propio) |
| React 19 | Declarado | Requerido (peer) | No confirmado | No confirmado | No confirmado |
| Tabla de datos | Sí | No confirmado | Table sí; DataGrid **de pago** | No | No en el núcleo |
| Gráficos | Sí (Chart, sobre Recharts) | Solo canary | **De pago** (Pro) | No | Sí (`@mantine/charts`, Recharts) |
| Formulario, diálogo, toast, tabs | Sí | No confirmados uno por uno (150+ componentes) | Sí | Sí | Sí |
| Para agentes | **MCP oficial + llms.txt**; v0 genera shadcn por defecto | CLI que escribe AGENTS.md + MCP | CLI | llms.txt | llms.txt |
| Licencia | MIT | MIT | Apache 2.0 | MIT | MIT |
| Código en el repo | **Sí** (se copia) | Solo con swizzle | No | No | No |

Fuentes de la tabla: [1]–[13].

## Datos de adopción

| Biblioteca | Descargas npm / semana | Estrellas GitHub |
| --- | --- | --- |
| Base UI (`@base-ui/react`) | 30,0 M | 11.505 |
| shadcn (paquete de la CLI, no los componentes) | 17,9 M | 129.236 |
| Mantine (`@mantine/core`) | 3,6 M | 32.031 |
| HeroUI | 1,0 M | 31.331 |
| Astryx (`@astryxdesign/core`) | 0,75 M | 33.458 |

Semana del 2026-11-20 al 26 [14] [15]. En State of React 2025, shadcn/ui la usa el 56,1% (MUI el 57,2%) [16].
Las descargas de Base UI incluyen su uso como dependencia de otras bibliotecas: no equivalen a proyectos que la eligen.

## Experiencia práctica

- **shadcn/ui:** la migración a Tailwind v4 tiene cambios silenciosos (anillo de foco de 3 px a 1 px, borde por defecto `currentColor`,
  componentes viejos que pierden animaciones y colores) y en monorepos hay que declarar `@source` para que Tailwind detecte las clases [17] [18].
  Como el proyecto empieza desde cero en v4, no aplica la migración, pero el `@source` sí (es un monorepo).
- **Mantine:** un caso la eligió sobre shadcn por tablas y formularios completos; otro hizo el camino inverso [19] [20].
- **Astryx:** la primera impresión recomienda usarla en proyectos nuevos con React 19 **solo si se pueden absorber cambios 0.x** [21].
- **Agentes:** las bibliotecas con el código en el repo se modifican mejor por agentes (fuente con sesgo comercial) [22]. v0 acierta con
  formularios y tableros simples, pero no con lógica de negocio (impresión personal, sin métricas) [23].

## Contradicciones y lo que falta

- **Fechas de Astryx:** repo creado en enero de 2026 frente a apertura pública en junio según fuentes secundarias.
- **No hay mediciones publicadas** de qué tan bien generan código los agentes con cada biblioteca; el único dato es general (React con IA) [24].
- Sin confirmar: el rango de React de HeroUI, Base UI y Mantine, y la lista completa de componentes de Astryx.

## Propuestas para la base (aplicadas el 2026-11-27 en [[0011-shadcn-tailwind-components]])

1. **ADR 0011:** shadcn/ui + Tailwind v4 como biblioteca de componentes, con Storybook para revisar los prototipos.
2. **Gráficos con Recharts** (el componente Chart de shadcn) en lugar de Chart.js, por coherencia: actualizar las ADR 0009 y 0010.
3. **Skill `design-screens`:** pasar de maquetas HTML a **prototipos React con componentes shadcn y stories de Storybook** (un story por estado).
4. **Configurar el MCP oficial de shadcn** para que los agentes consulten los componentes, y en el esqueleto declarar `@source` de Tailwind para el monorepo (queda en el issue 8 del backlog).
5. **Revisar Astryx cuando salga la 1.0** (anotarlo en los pendientes técnicos).

## Fuentes

| # | Fuente | Qué respalda |
| --- | --- | --- |
| 1 | [shadcn/ui: instalación con Vite](https://ui.shadcn.com/docs/installation/vite) | Vite y Tailwind v4 |
| 2 | [shadcn/ui: Tailwind v4](https://ui.shadcn.com/docs/tailwind-v4) | Tailwind v4 y React 19 |
| 3 | [shadcn/ui: componentes](https://ui.shadcn.com/docs/components) | Tabla, gráficos, diálogo, toast, tabs |
| 4 | [shadcn/ui: MCP](https://ui.shadcn.com/docs/mcp) | Servidor MCP para agentes |
| 5 | [shadcn-ui/ui: licencia](https://raw.githubusercontent.com/shadcn-ui/ui/main/LICENSE.md) | MIT |
| 6 | [Astryx: README](https://raw.githubusercontent.com/facebook/astryx/main/README.md) | Beta, React 19, StyleX, CLI |
| 7 | [Astryx: licencia](https://raw.githubusercontent.com/facebook/astryx/main/LICENSE) | MIT |
| 8 | [HeroUI: componentes](https://heroui.com/docs/react/components) | Componentes gratis y Pro |
| 9 | [HeroUI: frameworks](https://heroui.com/docs/react/getting-started/frameworks) | Vite y Tailwind v4 |
| 10 | [Base UI: inicio rápido](https://base-ui.com/react/overview/quick-start) | Sin estilos, componentes |
| 11 | [Base UI: releases](https://base-ui.com/react/overview/releases) | v1.0 y versión actual |
| 12 | [Mantine: Vite](https://mantine.dev/guides/vite/) | PostCSS, no Tailwind |
| 13 | [Mantine: llms.txt](https://mantine.dev/llms.txt) | Documentación para LLMs |
| 14 | [npm: descargas de shadcn](https://api.npmjs.org/downloads/point/last-week/shadcn) | Descargas semanales (y las demás en la nota de datos) |
| 15 | [GitHub: shadcn-ui/ui](https://api.github.com/repos/shadcn-ui/ui) | Estrellas e issues (y los demás repos en la nota de datos) |
| 16 | [State of React 2025: bibliotecas](https://2025.stateofreact.com/en-US/libraries/) | Uso de shadcn/ui y MUI |
| 17 | [shadcn-ui/ui: discusión #6714](https://github.com/shadcn-ui/ui/discussions/6714) | Problemas con Tailwind v4 y monorepos |
| 18 | [21st.dev: migración de shadcn a Tailwind v4](https://21st.dev/blog/shadcn-tailwind-v4-migration) | Cambios silenciosos |
| 19 | [Hashnode: por qué elegí Mantine sobre shadcn/ui](https://hashnode.com/posts/why-i-chose-mantine-over-shadcnui-for-every-dashboard-project/69c4fc9008e387ca500c5b0d) | Caso a favor de Mantine |
| 20 | [LogRocket: Good DX is not enough](https://blog.logrocket.com/good-dx-not-enough/) | Caso a favor de shadcn |
| 21 | [OpenReplay: primer vistazo a Astryx](https://blog.openreplay.com/first-look-astryx-meta-design-system/) | Riesgos de Astryx |
| 22 | [Untitled UI: bibliotecas para vibe coding](https://www.untitledui.com/blog/vibe-coding-libraries) | Código en el repo y agentes |
| 23 | [dev.to: análisis práctico de v0](https://dev.to/_7fb6011b57d383122b5a/v0-hands-on-review-startup-speed-completion-accuracy-and-monthly-cost-5348) | v0 y shadcn |
| 24 | [Addy Osmani: qué tan buena es la IA programando React](https://addyosmani.com/blog/how-good-is-ai-at-coding-react-really/) | Dato general de IA y React |

El resto de las fuentes está en cada nota de investigador.

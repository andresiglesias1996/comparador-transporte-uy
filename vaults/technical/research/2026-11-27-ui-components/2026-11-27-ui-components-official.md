---
titulo: "Componentes UI para React: ángulo oficial"
tipo: investigacion
area: frontend
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-27-ui-components-synthesis]]"
---

# Componentes UI para React: ángulo oficial

Solo documentación y repositorios oficiales de cada biblioteca. Ninguna biblioteca cubre todo lo que pide el proyecto: shadcn/ui y HeroUI traen tabla, card, diálogo, toast y tabs; el gráfico en shadcn es gratuito, en HeroUI es Pro. Base UI y Mantine tienen formularios y overlays, pero no tabla de datos en su núcleo. Astryx es la más nueva (beta) y declara más de 150 componentes, pero la página oficial no enumera los componentes pedidos. React 19 aparece como soportado en la documentación de shadcn/ui (v4) y Astryx (19 o posterior). Para HeroUI, Base UI y Mantine no se confirmó el rango de versiones de React en las páginas consultadas.

## Hallazgos

### shadcn/ui
- Instalación con Vite: `pnpm dlx shadcn@latest init -t vite` (proyecto nuevo) o con Tailwind instalado a mano: `tailwindcss @tailwindcss/vite`, `@import "tailwindcss";` en el CSS, alias `@` en `tsconfig` y `vite.config`, luego `pnpm dlx shadcn@latest init`. [1]
- Tailwind v4 y React 19: la documentación dice que los componentes se actualizaron para Tailwind v4 y React 19, que se quitaron los `forwardRef` y que cada primitiva tiene `data-slot`. [2]
- Componentes listados: Data Table, Chart, Card, Dialog, Toast, Tabs, Field/Input/Textarea/Select/Checkbox/Radio Group y secciones de formularios con React Hook Form, TanStack Form y Formisch. No hay un componente "Form" independiente. Sonner no aparece; existe Toast. [3]
- Primitivas: la página de Tailwind v4 usa ejemplos con `@radix-ui/*`, pero no lo declara de forma explícita en el texto consultado. [2]
- Theming: variables de tema con `@theme inline` (documentado en la guía de Tailwind v4). [2]
- Herramientas para agentes: servidor MCP (`pnpm dlx shadcn@latest mcp init --client claude` o configuración manual con `npx shadcn@latest mcp`). Permite listar, buscar e instalar componentes desde registros, con soporte de registros privados por namespace en `components.json`. Las herramientas concretas no se enumeran en la página. [4]
- llms.txt: disponible en `/llms.txt`. [3]
- Licencia: MIT (2023), titular shadcn. [5]
- Estado: documentación vigente en v4 (v3 queda en un subdominio aparte). La versión del paquete no se confirmó en las páginas abiertas.

### Astryx (Meta)
- Repositorio: `facebook/astryx`. Licencia MIT (2026), titular Meta Platforms, Inc. [6]
- Estado: beta, declarado en el README. Los gráficos (`@astryxdesign/charts`) solo se publican con el dist-tag `@canary`. [7]
- Requisitos: React 19 o posterior (peer dependency de `@astryxdesign/core`). Los estilos internos usan StyleX; el consumidor puede sobrescribir con `className` (Tailwind, CSS Modules o CSS plano). [7]
- Instalación: `@astryxdesign/core`, un tema (por ejemplo `@astryxdesign/theme-neutral`), `@stylexjs/stylex` y `@astryxdesign/cli` como dev dependency; luego `init`. La página remite al README de core para Vite; no hay pasos de Vite en el texto consultado. [7]
- Componentes: el README declara más de 150, con TypeScript completo. La página de componentes no se abrió; no se confirmó si hay Form, Table, Card, Dialog, Toast y Tabs con esos nombres. Las fuentes secundarias dan cifras distintas (105+, 14) y no se usan. [7]
- Theming: siete temas (neutral, butter, chocolate, matcha, stone, gothic, y2k); cada tema es un conjunto de propiedades CSS custom; modo oscuro incluido. [7]
- Accesibilidad: declara componentes accesibles y una sección de Foundations sobre accesibilidad; no declara nivel WCAG. [7]
- Agentes: CLI (`init`, `component --list`, `docs`, plantillas, temas, codemods) y guía para AGENTS.md/CLAUDE.md. No se confirmó MCP en la página consultada. [7]

### HeroUI (v3)
- Instalación con Vite: `npx heroui-cli@latest init -t vite`. Sin provider. Tailwind v4 es requisito: `@import "tailwindcss";` seguido de `@import "@heroui/styles";`. Tailwind v3 no funciona. [8]
- Compatibilidad con React 19: no aparece en la página consultada. [8]
- Licencia del repositorio: Apache License 2.0 (copyright NextUI Inc., 2025), según el archivo LICENSE de `heroui-inc/heroui`. [9]
- Componentes gratuitos: TextField, Input, TextArea, Form, Fieldset, Table (con orden, selección, redimensionado y scroll infinito), Card, Modal, AlertDialog, Drawer, Toast, Tabs. [10]
- Componentes Pro (de pago, según la documentación): gráficos completos (AreaChart, BarChart, LineChart, PieChart, RadarChart, RadialChart, ComposedChart, ChartTooltip) y DataGrid (columnas fijas, virtualización, reordenación de filas, carga asíncrona). [10]
- Theming: variables CSS (`--accent`, `--radius`) en `:root`; modo oscuro con `.dark` o `data-theme="dark"`. [8]
- Estado: el CLI `heroui-cli` se publica en la versión 3.0.4 en unpkg; la página de frameworks no declara si v3 es estable o beta. Verificar en npm antes de fijar versión. [8][11]
- llms.txt y MCP: no aparecen en las páginas consultadas.

### Base UI (MUI)
- Paquete: `@base-ui/react` (no `@base-ui-components/react`). Versión 1.9.0 según la página de instalación; la página de releases marca 1.9.0 como última estable. [12][13]
- Instalación: `pnpm add @base-ui/react`. Tree-shakable. [12]
- Naturaleza: componentes sin estilos (unstyled); compatible con Tailwind, CSS Modules o CSS-in-JS. [12]
- Componentes listados en la página: Form, Dialog, Toast, Tabs, entre otros. No hay componente Table ni de gráficos. [12]
- Licencia: MIT (2019), titular Material-UI SAS. [14]
- Accesibilidad: la documentación enlaza a una sección de accesibilidad sin afirmaciones concretas. [12]
- Agentes: `llms.txt` en la sección Handbook y enlace "View as Markdown" en cada página. [12]
- Compatibilidad con React: no se confirmó el rango de React en la página de releases consultada. [13]

### Mantine
- Vite (guía oficial, versión 9.8.2 indicada en la página): instalar `@mantine/core` y `@mantine/hooks` (mínimo); el resto de paquetes requiere importar estilos. Configuración con PostCSS (`postcss-preset-mantine`, `postcss-simple-vars`), `MantineProvider` y `@mantine/core/styles.css`. No menciona Tailwind. [15]
- Plantillas oficiales: `vite-template` (Vitest, oxfmt, Storybook, oxlint), `vite-min-template` y `vite-vanilla-extract-template`. [15]
- Charts: `@mantine/charts`, basado en Recharts; se instala aparte. [15]
- Tabla de datos: no aparece en el núcleo de Mantine en la guía consultada. Las opciones de tabla mencionadas (mantine-react-table, mantine-datatable) son de terceros y no se usan como fuente oficial. [15]
- Versión: el índice de changelogs para LLMs muestra v9.8.0 como la más alta. [16]
- Licencia: MIT (2021), titular Vitaly Rtishchev. [17]
- Agentes: índice `llms.txt` y archivo consolidado `llms-full.txt` en la ruta `/llms`. No se confirmó servidor MCP. [16]
- Compatibilidad con Tailwind: no declarada. Compatibilidad con React 19: no confirmada en las páginas consultadas.

## Contradicciones o dudas

- Astryx: el README dice más de 150 componentes; fuentes secundarias dan 105+ y 14. Se usa el dato del README. Las fechas de lanzamiento también varían entre fuentes secundarias y no se usan.
- Mantine: la versión actual aparece como 9.8.0 (changelogs) y 9.8.2 (guía Vite). Una fuente secundaria menciona 9.2.1 como estable en mayo de 2026. Se usa el dato oficial más reciente; verificar en npm.
- HeroUI: la guía de Vite no declara estado (v3 estable o beta). Una fuente secundaria dice que `@heroui/react` 3.0.0 es estable y otra recomienda el tag `@beta`. Dato pendiente de verificar en npm.
- shadcn/ui: la página de Tailwind v4 usa `@radix-ui/*`; no dice si todos los componentes dependen de Radix o si hay primitivas de Base UI. Pendiente.

## Limitaciones

- No se abrieron las páginas de componentes individuales de Astryx, Base UI ni Mantine; los componentes pedidos se verificaron solo en las páginas de índice o en el README.
- No se verificaron las versiones exactas de React peer dependency de Base UI, Mantine y HeroUI.
- Accesibilidad: solo se anotó lo que las páginas declaran; no se consultaron auditorías ni cumplimiento WCAG.
- Tokens de diseño: se anotó el mecanismo de theming de cada una; no se comparó la granularidad de tokens.
- No se consultó npm ni GitHub Releases para versiones exactas; las versiones se toman de las páginas de documentación.
- Los datos de adopción, comparativas y experiencias quedan fuera de este ángulo.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [shadcn/ui · Vite](https://ui.shadcn.com/docs/installation/vite) | Pasos de instalación con Vite, plugin de Tailwind y alias | sin fecha en la página | 2026-11-27 |
| 2 | [shadcn/ui · Tailwind v4](https://ui.shadcn.com/docs/tailwind-v4) | Tailwind v4, React 19, `data-slot`, `@theme inline`, paquetes `@radix-ui/*` en ejemplos | sin fecha en la página | 2026-11-27 |
| 3 | [shadcn/ui · Componentes](https://ui.shadcn.com/docs/components) | Lista de componentes (Data Table, Chart, Toast, Tabs, Dialog, Card), llms.txt | sin fecha en la página | 2026-11-27 |
| 4 | [shadcn/ui · MCP](https://ui.shadcn.com/docs/mcp) | Servidor MCP, configuración por cliente, registros y namespaces | sin fecha en la página | 2026-11-27 |
| 5 | [shadcn-ui/ui · LICENSE.md](https://raw.githubusercontent.com/shadcn-ui/ui/main/LICENSE.md) | Licencia MIT (2023), titular shadcn | 2023 | 2026-11-27 |
| 6 | [facebook/astryx · LICENSE](https://raw.githubusercontent.com/facebook/astryx/main/LICENSE) | Licencia MIT (2026), titular Meta Platforms, Inc. | 2026 | 2026-11-27 |
| 7 | [facebook/astryx · README](https://raw.githubusercontent.com/facebook/astryx/main/README.md) | Beta, React 19+, StyleX, instalación, 150+ componentes, temas, CLI, charts canary | sin fecha en el README | 2026-11-27 |
| 8 | [HeroUI · Frameworks](https://heroui.com/docs/react/getting-started/frameworks) | Instalación con Vite, Tailwind v4, sin provider, theming | sin fecha en la página | 2026-11-27 |
| 9 | [heroui-inc/heroui · LICENSE](https://raw.githubusercontent.com/heroui-inc/heroui/HEAD/LICENSE) | Apache 2.0 (copyright NextUI Inc., 2025) | 2025 | 2026-11-27 |
| 10 | [HeroUI · Componentes](https://heroui.com/docs/react/components) | Componentes gratuitos y Pro (charts y DataGrid) | sin fecha en la página | 2026-11-27 |
| 11 | [heroui-cli · README (unpkg)](https://unpkg.com/heroui-cli@3.0.4/README.md) | Versión 3.0.4 del CLI, plantilla Vite | sin fecha | 2026-11-27 |
| 12 | [Base UI · Quick start](https://base-ui.com/react/overview/quick-start) | Paquete `@base-ui/react`, unstyled, componentes listados, llms.txt | sin fecha en la página | 2026-11-27 |
| 13 | [Base UI · Releases](https://base-ui.com/react/overview/releases) | Última estable v1.9.0 | 2026-10-09 | 2026-11-27 |
| 14 | [mui/base-ui · LICENSE](https://raw.githubusercontent.com/mui/base-ui/master/LICENSE) | Licencia MIT (2019), titular Material-UI SAS | 2019 | 2026-11-27 |
| 15 | [Mantine · Vite](https://mantine.dev/guides/vite/) | Instalación con PostCSS, paquetes, plantillas, charts (Recharts) | v9.8.2 indicada | 2026-11-27 |
| 16 | [Mantine · llms.txt](https://mantine.dev/llms.txt) | Índice para LLMs, llms-full.txt, versión 9.8.0 en changelogs | 2026 | 2026-11-27 |
| 17 | [mantinedev/mantine · LICENSE](https://raw.githubusercontent.com/mantinedev/mantine/master/LICENSE) | Licencia MIT (2021), titular Vitaly Rtishchev | 2021 | 2026-11-27 |

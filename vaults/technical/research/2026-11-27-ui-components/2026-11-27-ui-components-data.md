---
titulo: "Biblioteca de componentes React: datos"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-27-ui-components-synthesis]]"
---

# Biblioteca de componentes React: datos

Respuesta principal: shadcn/ui tiene más estrellas en GitHub que las demás (129.236) y uso similar al de MUI en State of React 2025 (56,1 % frente a 57,2 %). Su paquete npm `shadcn` es la CLI, no el código de los componentes, así que sus descargas no son comparables. Entre los paquetes de componentes, Base UI tiene más descargas semanales (30,0 M), seguido de Mantine (3,6 M) y HeroUI (1,0 M). No se encontró ninguna medición publicada de qué tan bien generan código los agentes con estas bibliotecas [1][2][3][4][5][6][7][8][9][10][11][12][13][14][15][16][17][18][19].

## Hallazgos

### Descargas semanales de npm (semana 2026-11-20 a 2026-11-26)

| Paquete | Biblioteca | Descargas / semana | Fuente |
| --- | --- | --- | --- |
| `@base-ui/react` | Base UI (MUI) | 30.005.143 | [2] |
| `shadcn` | shadcn/ui (CLI, no componentes) | 17.931.411 | [1] |
| `react-aria-components` | React Aria (Adobe), referencia de primitivas | 8.331.751 | [4] |
| `@mantine/core` | Mantine | 3.606.782 | [3] |
| `@heroui/react` | HeroUI | 1.005.972 | [5] |
| `@astryxdesign/core` | Astryx (Meta) | 745.951 | [6] |

- Las cifras de ~3 M para `shadcn` que aparecían en búsquedas secundarias quedan superadas por la API directa (17,9 M). Se usa la API. [1]

### GitHub (consulta 2026-11-27)

| Repositorio | Estrellas | Forks | Issues abiertos (incluye PRs) | Último push | Creado | Fuente |
| --- | --- | --- | --- | --- | --- | --- |
| shadcn-ui/ui | 129.236 | 11.453 | 1.748 | 2026-11-27 | 2023-01-04 | [7] |
| meta/astryx (ex facebook/astryx) | 33.458 | 2.608 | 805 | 2026-11-27 | 2026-01-09 | [11] |
| mantinedev/mantine | 32.031 | 2.444 | 79 | 2026-11-23 | 2021-01-07 | [8] |
| heroui-inc/heroui | 31.331 | 2.247 | 12 | 2026-11-26 | 2021-04-22 | [9] |
| mui/base-ui | 11.505 | 635 | 507 | 2026-11-27 | 2024-02-23 | [10] |

- Mantine y HeroUI tienen muy pocos issues abiertos respecto de su tamaño (79 y 12). shadcn tiene el mayor volumen absoluto de issues abiertos. El dato de issues no mide calidad; solo muestra el volumen pendiente.

### Frecuencia de releases y cambios incompatibles (último año)

- **shadcn/ui** (CLI `shadcn` y paquetes `@shadcn/*`): al menos 36 releases entre 2026-07-17 y 2026-11-25 (la lista se truncó; hay más). Versión actual de la CLI: 4.23.1 (2026-11-25). No se revisó el texto de las releases para cambios incompatibles. [12]
- **Mantine**: al menos 13 releases entre 2026-08-31 y 2026-11-20, todas de la línea 9.x (la lista se truncó). No aparece un salto de versión mayor en el rango visible. Versión mayor actual: 9. No se revisó el texto de releases por cambios incompatibles. [13]
- **HeroUI**: al menos 25 releases desde 2025-11-27 (lista truncada). Hitos documentados en las notas de release:
  - `@heroui/react` 3.0.0 (2026-03-22): "A complete rewrite for React", es decir, un cambio mayor de API. [14]
  - 3.0.5 (2026-05-16): sección "Breaking Changes" (renombra `Text` a `Typography`). [14]
  - 3.2.0 (2026-06-16): sección "Breaking Changes" (`Radio`, `Checkbox` y `Switch` pasan a composición explícita con `*.Content`). [14]
- **Base UI**: 13 releases desde 2025-11-27 hasta v1.9.0 (lista completa, verificada). Versión 1.0.0 el 2025-12-11. Las notas mencionan cambios incompatibles en v1.0.0-rc.0 (2025-12-04), v1.0.0 (2025-12-11), v1.3.0 (2026-03-12), v1.5.0 (2026-05-19) y v1.6.0 (2026-06-18). [15]
- **Astryx**: repo creado el 2026-01-09 según GitHub [11]. Las fuentes secundarias dicen que se abrió el 28 de junio de 2026 y que está en beta bajo MIT; una fuente da el 18 de junio como fecha del anuncio. No se encontró historial de releases verificado. Ver Contradicciones.

### Tamaño de bundle

- `@mantine/core` versión 8.3.0 (paquete completo, 6 dependencias): 421.116 bytes minificado, 126.010 bytes gzip. Es el tamaño de todo el paquete, no de un componente aislado; con tree-shaking el consumo real es menor, y no se midió. [16]
- Sin datos verificados para shadcn/ui (copia el código de cada componente al proyecto, por eso no tiene bundle de paquete), HeroUI, Base UI ni Astryx. Quedan como `pendiente`.

### Encuestas

- **State of React 2025, sección Libraries (2025.stateofreact.com)**. Primera fila visible: MUI usada por el 57,2 % (34,3 % la conoce, 7,8 % nunca oyó hablar), 2.772 respondientes. shadcn/ui: 56,1 % la usó (32,7 % la conoce, 10,7 % nunca oyó hablar), 2.768 respondientes. La tabla dice "Show All (26 hidden)"; no se abrieron las demás filas. [17]
- **State of JS 2025, sección Libraries (2025.stateofjs.com)**. Las 10 filas visibles son de build tools, frameworks, testing y meta-frameworks: no aparece ninguna biblioteca de componentes en el top 10. Se abrió la página principal de la sección; las 50 filas ocultas no se revisaron. Ninguna cifra de componentes de esta encuesta quedó verificada. [18]

### Calidad de código generado por agentes de IA

- No se encontró ninguna medición publicada de la calidad de código que generan agentes de IA con shadcn/ui, Mantine, HeroUI, Base UI ni Astryx.
- Como dato general (no específico de bibliotecas), la publicación de Addy Osmani cita, con fuentes de terceros: Next.js Evals (dic. 2025), mejor modelo con ~42 % de éxito (gpt-5-codex y Gemini 3 Pro Preview, 42 %; Claude Opus 4.5, 40 %); Web-Bench, ~25 % de tareas multi-paso resueltas. Son tareas de React en general, sin biblioteca de componentes concreta. [19]
- El mismo artículo afirma que React + TypeScript + Tailwind + shadcn/ui es un stack hacia el que converge la práctica, pero no mide ningún resultado sobre shadcn/ui. [19]
- Las cifras de Design Arena (UI Components, 2025-11-18: Gemini 3 Pro 1500, GPT-5.1 1387, Claude Sonnet 4.5 1357) vienen del mismo artículo y no fueron verificadas en Design Arena. Miden preferencia de votantes sobre diseños generados, no uso de una biblioteca. [19]

## Contradicciones o dudas

- **Descargas de shadcn**: una búsqueda secundaria dio ~3 M semanales; la API npm da 17,9 M para el paquete `shadcn`. Se usa la API. Puede haber otros paquetes de shadcn; no se midieron.
- **Fecha de lanzamiento de Astryx**: GitHub indica creación del repo el 2026-01-09 [11]; fuentes secundarias indican apertura pública el 2026-06-28 y anuncio el 2026-06-18. No se resolvió.
- **Cantidad de respondientes de State of React**: una búsqueda secundaria dio 3.760 participantes en total; la tabla muestra 2.772 para MUI. Son cifras por fila, no el total de la encuesta; no se verificó el total.
- **Base UI como primitiva por defecto de shadcn/ui** (julio 2026): aparece en blogs secundarios; no se encontró fuente primaria. No se usa como dato.
- **Componentes de Astryx**: las fuentes dan entre 14 y 150+. Sin verificar en el repo.

## Limitaciones

- Las descargas de npm son de una sola semana: pueden tener picos. No hay serie histórica.
- Los conteos de releases están truncados por la herramienta; los totales reales son mayores que los citados.
- No se revisó el texto completo de las releases de shadcn, Mantine ni Astryx para cambios incompatibles.
- Bundle size: solo `@mantine/core` 8.3.0 (versión anterior a la 9.x actual). Sin tamaños por componente comunes (botón, diálogo, tabla, formulario) para ninguna biblioteca. Pendiente.
- Encuestas: no se encontró en State of JS 2025 ningún dato de biblioteca de componentes en la parte visible.
- Búsquedas que no se abrieron y por eso no se usan como fuente: un benchmark de React para agentes (ReactBench) citado en una búsqueda secundaria; y una estimación de 90 % de desarrolladores que usan IA, sin fuente.
- Las fuentes son de vendedores, blogs de comparación o encuestas; no hay medición independiente de calidad.
- El contexto de país de AGENTS.md no aplica: es un tema de software y todas las fuentes son internacionales.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [npm downloads API: shadcn](https://api.npmjs.org/downloads/point/last-week/shadcn) | 17.931.411 descargas/semana | 2026-11-20 a 2026-11-26 | 2026-11-27 |
| 2 | [npm downloads API: @base-ui/react](https://api.npmjs.org/downloads/point/last-week/@base-ui/react) | 30.005.143 descargas/semana | 2026-11-20 a 2026-11-26 | 2026-11-27 |
| 3 | [npm downloads API: @mantine/core](https://api.npmjs.org/downloads/point/last-week/@mantine/core) | 3.606.782 descargas/semana | 2026-11-20 a 2026-11-26 | 2026-11-27 |
| 4 | [npm downloads API: react-aria-components](https://api.npmjs.org/downloads/point/last-week/react-aria-components) | 8.331.751 descargas/semana | 2026-11-20 a 2026-11-26 | 2026-11-27 |
| 5 | [npm downloads API: @heroui/react](https://api.npmjs.org/downloads/point/last-week/@heroui/react) | 1.005.972 descargas/semana | 2026-11-20 a 2026-11-26 | 2026-11-27 |
| 6 | [npm downloads API: @astryxdesign/core](https://api.npmjs.org/downloads/point/last-week/@astryxdesign/core) | 745.951 descargas/semana | 2026-11-20 a 2026-11-26 | 2026-11-27 |
| 7 | [GitHub API: shadcn-ui/ui](https://api.github.com/repos/shadcn-ui/ui) | 129.236 estrellas; 1.748 issues abiertos | 2026-11-27 | 2026-11-27 |
| 8 | [GitHub API: mantinedev/mantine](https://api.github.com/repos/mantinedev/mantine) | 32.031 estrellas; 79 issues | 2026-11-27 | 2026-11-27 |
| 9 | [GitHub API: heroui-inc/heroui](https://api.github.com/repos/heroui-inc/heroui) | 31.331 estrellas; 12 issues | 2026-11-27 | 2026-11-27 |
| 10 | [GitHub API: mui/base-ui](https://api.github.com/repos/mui/base-ui) | 11.505 estrellas; 507 issues | 2026-11-27 | 2026-11-27 |
| 11 | [GitHub API: facebook/astryx (redirige a meta/astryx)](https://api.github.com/repos/facebook/astryx) | 33.458 estrellas; creado 2026-01-09 | 2026-11-27 | 2026-11-27 |
| 12 | [GitHub API: releases de shadcn-ui/ui](https://api.github.com/repos/shadcn-ui/ui/releases?per_page=100) | 36 releases visibles, 2026-07-17 a 2026-11-25 | 2026-11-25 | 2026-11-27 |
| 13 | [GitHub API: releases de mantinedev/mantine](https://api.github.com/repos/mantinedev/mantine/releases?per_page=100) | 13 releases visibles, 9.x, 2026-08-31 a 2026-11-20 | 2026-11-20 | 2026-11-27 |
| 14 | [GitHub API: releases de heroui-inc/heroui](https://api.github.com/repos/heroui-inc/heroui/releases?per_page=100) | 3.0.0 (2026-03-22), 3.0.5 y 3.2.0 con cambios incompatibles | 2026-03-22 a 2026-06-16 | 2026-11-27 |
| 15 | [GitHub API: releases de mui/base-ui](https://api.github.com/repos/mui/base-ui/releases?per_page=100) | 13 releases desde 2025-11-27; v1.0.0 el 2025-12-11 | 2025-12-04 a 2026-06-18 | 2026-11-27 |
| 16 | [Bundlephobia: @mantine/core 8.3.0](https://bundlephobia.com/api/size?package=@mantine/core@8.3.0) | 421.116 bytes min; 126.010 gzip; 6 dependencias | versión 8.3.0 | 2026-11-27 |
| 17 | [State of React 2025: Libraries](https://2025.stateofreact.com/en-US/libraries/) | MUI 57,2 %; shadcn/ui 56,1 % (uso) | 2025 | 2026-11-27 |
| 18 | [State of JS 2025: Libraries](https://2025.stateofjs.com/en-US/libraries) | Top 10 sin bibliotecas de componentes | 2025 | 2026-11-27 |
| 19 | [Addy Osmani: How Good Is AI at Coding React (Really)?](https://addyosmani.com/blog/how-good-is-ai-at-coding-react-really/) | Next.js Evals ~42 %; Web-Bench ~25 %; Design Arena UI Components (citado) | dic. 2025 (citado) | 2026-11-27 |

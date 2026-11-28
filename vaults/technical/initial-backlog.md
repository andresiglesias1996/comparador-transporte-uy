---
titulo: Backlog inicial
tipo: indice
area: proyecto
tags: [technical, pendientes]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[0006-issues-for-agents]]"
  - "[[architecture]]"
  - "[[technical-pending]]"
---

# Backlog inicial

Primeros issues, en orden. Salen de las propuestas de las investigaciones del 2026-11-25. Cuando el repo esté en GitHub,
cada fila se convierte en un issue con la plantilla `issue.yml` ([[0006-issues-for-agents]]).

| # | Issue | Objetivo | Depende de | Notas a leer |
| --- | --- | --- | --- | --- |
| 1 | Esqueleto del monorepo | npm workspaces con `apps/web` (React 19 + Vite), `apps/api` (Fastify), `packages/engine` y `packages/data`; lint, tipos y Vitest; los dos proyectos de Vercel desplegando una página y un `/salud` | — | [[0009-stack-react-fastify-vercel-neon]] |
| 2 | Esquema de datos | Pasar `current-values` a YAML en `packages/data` con esquema y validación en CI (procedencia y vigencia obligatorias) | 1 | [[architecture]] |
| 3 | Motor de cálculo: energía y costos | Implementar R-01 a R-03 y R-11 en `packages/engine` con tests | 2 | Reglas de cálculo (vault business) |
| 4 | Motor de cálculo: horizonte y recomendación | Implementar R-05 a R-10, R-12 y R-13 con tests y golden set | 3 | [[golden-set]] |
| 5 | API de ruteo | `/rutas` en la API: llama a OpenRouteService (`api.heigit.org`) con la clave en variables de entorno, caché en la CDN de Vercel; prueba con una ruta en auto y una en bici | 1 | [[0005-openrouteservice-routing]] |
| 6 | Capa de ciclovías | Cargar los datos abiertos de ciclovías de Montevideo y calcular el % de una ruta sobre ciclovía | 5 | [[2026-11-25-routing-bike-lanes-synthesis]] |
| 7 | Prueba de Google Routes para ómnibus | Una consulta de prueba en Montevideo: ¿devuelve rutas de ómnibus? ¿cuánto cuesta? | — | [[0004-estimated-bus-v1]] |
| 8 | Sistema de diseño | `packages/ui`: shadcn/ui + Tailwind v4 (con `@source` para el monorepo), Recharts, galería de prototipos (`/galeria`, solo en desarrollo) que lee los `*.states.ts`, configuración de los tests `screen` (Vitest, Testing Library, jsdom y axe), MCP de shadcn para los agentes; tokens y componentes propios (tarjeta de medio, tabla comparativa, aviso, etiqueta de verificación) | 1 | [[0011-shadcn-tailwind-components]] |
| 9 | Formulario y resultados | Formulario de recorridos y situación; tabla, gráfico y mapa de resultados (con `design-screens`) | 4, 5, 8 | [[architecture]] |
| 10 | Base de datos y caché persistente | **Después del MVP.** Neon PostgreSQL para la caché persistente de rutas (y ramas para previews y tests), cuando la caché de la CDN no alcance | 5 | [[0009-stack-react-fastify-vercel-neon]] |
| 11 | Investigar precios de dos ruedas y depreciación | Correr la skill `research` sobre el tema 14 de los pendientes de negocio | — | Pendientes de negocio |

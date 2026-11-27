---
titulo: Backlog inicial
tipo: indice
area: proyecto
tags: [tecnica, pendientes]
actualizado: 2026-11-25
responsable: Andrés
relacionados:
  - "[[0006-issues-para-agentes]]"
  - "[[arquitectura]]"
  - "[[pendientes-tecnica]]"
---

# Backlog inicial

Primeros issues, en orden. Salen de las propuestas de las investigaciones del 2026-11-25. Cuando el repo esté en GitHub,
cada fila se convierte en un issue con la plantilla `issue.yml` ([[0006-issues-para-agentes]]).

| # | Issue | Objetivo | Depende de | Notas a leer |
| --- | --- | --- | --- | --- |
| 1 | Esqueleto del monorepo | npm workspaces con `apps/web` (React 19 + Vite), `apps/api` (Fastify), `packages/motor` y `packages/datos`; lint, tipos y Vitest; los dos proyectos de Vercel desplegando una página y un `/salud` | — | [[0009-stack-react-fastify-vercel-neon]] |
| 2 | Esquema de datos | Pasar `valores-actuales` a YAML en `packages/datos` con esquema y validación en CI (procedencia y vigencia obligatorias) | 1 | [[arquitectura]] |
| 3 | Motor de cálculo: energía y costos | Implementar R-01 a R-03 y R-11 en `packages/motor` con tests | 2 | Reglas de cálculo (vault negocio) |
| 4 | Motor de cálculo: horizonte y recomendación | Implementar R-05 a R-10, R-12 y R-13 con tests y golden set | 3 | [[golden-set]] |
| 5 | API de ruteo | `/rutas` en la API: llama a OpenRouteService (`api.heigit.org`) con la clave en variables de entorno, caché en la CDN de Vercel; prueba con una ruta en auto y una en bici | 1 | [[0005-ruteo-openrouteservice]] |
| 6 | Capa de ciclovías | Cargar los datos abiertos de ciclovías de Montevideo y calcular el % de una ruta sobre ciclovía | 5 | [[2026-11-25-ruteo-ciclovias-sintesis]] |
| 7 | Prueba de Google Routes para ómnibus | Una consulta de prueba en Montevideo: ¿devuelve rutas de ómnibus? ¿cuánto cuesta? | — | [[0004-omnibus-estimado-v1]] |
| 8 | Formulario y resultados | Formulario de recorridos y situación; tabla, gráfico y mapa de resultados | 4, 5 | [[arquitectura]] |
| 9 | Base de datos y caché persistente | **Después del MVP.** Neon PostgreSQL para la caché persistente de rutas (y ramas para previews y tests), cuando la caché de la CDN no alcance | 5 | [[0009-stack-react-fastify-vercel-neon]] |
| 10 | Investigar precios de dos ruedas y depreciación | Correr la skill `investigar` sobre el tema 14 de los pendientes de negocio | — | Pendientes de negocio |

---
titulo: Inicio · vault técnica
tipo: indice
area: proyecto
tags: [tecnica, indice]
actualizado: 2026-11-23
responsable: Andrés
relacionados:
  - "[[arquitectura]]"
  - "[[pendientes-tecnica]]"
  - "[[0003-arquitectura-web-propuesta]]"
  - "[[convenciones]]"
  - "[[0001-base-conocimiento-markdown]]"
  - "[[0002-vaults-obsidian-y-skill-busqueda]]"
  - "[[estrategia]]"
  - "[[riesgos]]"
  - "[[golden-set]]"
  - "[[roles]]"
  - "[[actualizar-valores]]"
  - "[[agregar-factor]]"
---

# Inicio · vault técnica

Cómo se construye, se testea y se opera el proyecto, y cómo trabajan los agentes.
Las reglas de negocio viven en la vault negocio.

## Software

- [[arquitectura]]: flujo de la web, datos, ruteo, motor de cálculo e interfaz.
- [[convenciones]]: notas, código, tests y commits.
- [[pendientes-tecnica]]: los 7 temas técnicos a investigar (ruteo, ómnibus, ciclovías…).

## Decisiones

- [[0001-base-conocimiento-markdown]]: Markdown con búsqueda por grep.
- [[0002-vaults-obsidian-y-skill-busqueda]]: dos vaults de Obsidian y skill de búsqueda.
- [[0003-arquitectura-web-propuesta]]: arquitectura de la web (reemplazada por la 0009).
- [[0004-omnibus-estimado-v1]]: el tiempo en ómnibus se estima en la versión 1.
- [[0005-ruteo-openrouteservice]]: ruteo con OpenRouteService e ingreso por mapa.
- [[0006-issues-para-agentes]]: cómo se escriben los issues.
- [[0007-flujo-spec-wiki-agentes]]: flujo issue → SPEC → desarrollo → wiki con agentes.
- [[0008-controles-obligatorios-pr]]: Gitleaks, dependencias, CodeQL, tests y protección de main en cada PR.
- [[0009-stack-react-fastify-vercel-neon]]: React + Fastify en Vercel, PostgreSQL en Neon, monorepo.
- [[0010-typescript-eslint-prettier]]: TypeScript estricto, ESLint con tipos y Prettier.

## Trabajo

- [[backlog-inicial]]: los primeros 9 issues, en orden.

## Investigaciones

- [[2026-11-25-ruteo-ciclovias-sintesis]]: servicios de ruteo, direcciones y datos de ciclovías.
- [[2026-11-25-transporte-publico-sintesis]]: datos para calcular viajes en ómnibus.
- [[2026-11-25-stack-web-sintesis]]: framework, mapas, datos y hosting.
- [[2026-11-25-github-issues-sintesis]]: cómo escribir issues para agentes.

## Testing

- [[2026-11-25-prueba-ruteo-osm]]: prueba de rutas y direcciones de OpenStreetMap en Montevideo.

- [[estrategia]]: niveles, propiedades y qué corre en CI.
- [[riesgos]]: qué puede salir mal en el mundo real.
- [[golden-set]]: casos con resultado esperado.

## Agentes

- [[roles]]: qué hace cada agente y qué puede tocar.
- [[actualizar-valores]]: playbook mensual de precios y tarifas.
- [[agregar-factor]]: playbook para sumar un factor nuevo.

## Relacionado en la vault negocio

- [inicio-negocio (negocio)](obsidian://open?vault=negocio&file=inicio-negocio)

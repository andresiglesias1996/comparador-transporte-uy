---
titulo: Inicio · vault técnica
tipo: indice
area: proyecto
tags: [technical, indice]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[architecture]]"
  - "[[technical-pending]]"
  - "[[0003-proposed-web-architecture]]"
  - "[[conventions]]"
  - "[[0001-markdown-knowledge-base]]"
  - "[[0002-obsidian-vaults-and-search-skill]]"
  - "[[strategy]]"
  - "[[risks]]"
  - "[[golden-set]]"
  - "[[roles]]"
  - "[[update-values]]"
  - "[[add-factor]]"
---

# Inicio · vault técnica

Cómo se construye, se testea y se opera el proyecto, y cómo trabajan los agentes.
Las reglas de negocio viven en la vault business.

## Software

- [[architecture]]: flujo de la web, datos, ruteo, motor de cálculo e interfaz.
- [[conventions]]: notas, código, tests y commits.
- [[ui-design]]: sistema de diseño de toda la app (principios, voz, tokens, formato de datos y patrones establecidos).
- [[technical-pending]]: los temas técnicos a investigar (ruteo, ómnibus, ciclovías…).

## Decisiones

- [[0001-markdown-knowledge-base]]: Markdown con búsqueda por grep.
- [[0002-obsidian-vaults-and-search-skill]]: dos vaults de Obsidian y skill de búsqueda.
- [[0003-proposed-web-architecture]]: arquitectura de la web (reemplazada por la 0009).
- [[0004-estimated-bus-v1]]: el tiempo en ómnibus se estima en la versión 1.
- [[0005-openrouteservice-routing]]: ruteo con OpenRouteService e ingreso por mapa.
- [[0006-issues-for-agents]]: cómo se escriben los issues.
- [[0007-spec-wiki-agents-flow]]: flujo issue → SPEC → desarrollo → wiki con agentes.
- [[0008-mandatory-pr-checks]]: Gitleaks, dependencias, CodeQL, tests y protección de main y develop en cada PR.
- [[0009-stack-react-fastify-vercel-neon]]: React + Fastify en Vercel, PostgreSQL en Neon, monorepo.
- [[0010-typescript-eslint-prettier]]: TypeScript estricto, ESLint con tipos y Prettier.
- [[0011-shadcn-tailwind-components]]: shadcn/ui + Tailwind v4, Recharts y galería de prototipos (sin Storybook).
- [[0012-screen-design-by-alternatives]]: cada pantalla se diseña con un brief fijo y 2 o 3 alternativas comparables.
- [[0013-main-develop-branches]]: git flow: `main` (principal, publicado) y `develop` (integración); el desarrollo corre en la misma carpeta, una SPEC a la vez.
- [[0014-tdd-separate-test-author]]: TDD con roles separados; un trabajo escribe los tests antes del código y el desarrollo nunca los toca.
- [[0015-pr-review-and-spec-lifecycle]]: Claude comenta cada PR (qué cambia y qué prueban los tests contra la SPEC); la SPEC está viva solo durante su PR y después se archiva sin cambios.
- [[0016-ai-dogfooder]]: un usuario nuevo (Haiku + Playwright CLI) prueba la web en local, en cada PR y en producción; issues solo si se confirman.

## Trabajo

- [[initial-backlog]]: los primeros 9 issues, en orden.

## Investigaciones

- [[2026-11-25-routing-bike-lanes-synthesis]]: servicios de ruteo, direcciones y datos de ciclovías.
- [[2026-11-25-public-transport-synthesis]]: datos para calcular viajes en ómnibus.
- [[2026-11-25-web-stack-synthesis]]: framework, mapas, datos y hosting.
- [[2026-11-25-github-issues-synthesis]]: cómo escribir issues para agentes.
- [[2026-11-27-ui-components-synthesis]]: biblioteca de componentes React (shadcn/ui, Astryx y otras).
- [[2026-11-27-ai-dogfooder-synthesis]]: dogfooder con IA (Haiku + Playwright CLI): capa de exploración, falsos positivos altos, costo bajo.
- [[2026-11-27-claude-code-action-official]]: cómo funciona claude-code-action (modos, entradas, herramientas base, seguridad).

## Testing

- [[2026-11-25-osm-routing-test]]: prueba de rutas y direcciones de OpenStreetMap en Montevideo.

- [[strategy]]: niveles, propiedades y qué corre en CI.
- [[risks]]: qué puede salir mal en el mundo real.
- [[golden-set]]: casos con resultado esperado.

## Agentes

- [[roles]]: qué hace cada agente y qué puede tocar.
- [[update-values]]: playbook mensual de precios y tarifas.
- [[add-factor]]: playbook para sumar un factor nuevo.

## Relacionado en la vault business

- [business-home (business)](obsidian://open?vault=business&file=business-home)

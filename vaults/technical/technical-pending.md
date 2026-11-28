---
titulo: Temas a investigar (técnica)
tipo: indice
area: proyecto
tags: [technical, pendientes]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[architecture]]"
  - "[[0009-stack-react-fastify-vercel-neon]]"
---

# Temas a investigar (técnica)

Decisiones técnicas que necesitan investigación antes de construir. Cada una se investiga con la skill
`research` y termina en un ADR en `decisions/`.

| # | Tema | Qué tiene que responder | Decide | Estado |
| --- | --- | --- | --- | --- |
| T1 | Servicio de ruteo | Qué servicio calcula distancia y tiempo en auto, bici, a pie y en ómnibus para Uruguay; costo, límites y calidad (OpenRouteService, OSRM, GraphHopper, Google Routes, otros) | Cálculo de distancias | Hecho: [[2026-11-25-routing-bike-lanes-synthesis]] |
| T2 | Transporte público | Si hay datos abiertos de líneas y horarios (GTFS) y cómo calcular viajes en ómnibus (OpenTripPlanner u otro) | Tiempos en ómnibus | Hecho: [[2026-11-25-public-transport-synthesis]] |
| T3 | Datos de ciclovías | Si alcanza con OpenStreetMap o hay datos abiertos oficiales; cómo medir % de recorrido con ciclovía | Factor ciclovías | Hecho: [[2026-11-25-routing-bike-lanes-synthesis]] |
| T4 | Geocodificación | Cómo convertir direcciones uruguayas en coordenadas (Nominatim, otros) y su precisión | Ingreso de recorridos | Hecho: [[2026-11-25-routing-bike-lanes-synthesis]] |
| T5 | Carga de datos | Cómo cargar y mantener precios y tarifas fácil: archivos en el repo, planilla, CMS o base de datos | Mantenimiento de datos | Hecho: [[2026-11-25-web-stack-synthesis]] |
| T6 | Framework web y mapas | Stack del frontend, librería de mapas y de gráficos | Web | Hecho: [[2026-11-25-web-stack-synthesis]] |
| T7 | Hosting y costos | Dónde publicar y cuánto cuesta con el tráfico esperado | Despliegue | Hecho: [[2026-11-25-web-stack-synthesis]] |
| T8 | GitHub issues con agentes | Cómo organizar el trabajo en issues (plantillas, labels, milestones) y cómo escribir y resolver issues con agentes de IA | Flujo de trabajo | Hecho: [[2026-11-25-github-issues-synthesis]] |
| T9 | Fastify en Vercel | Cómo se ejecuta Fastify como Vercel Function (adaptador o soporte nativo), límites de duración, arranque en frío y caché de respuestas en la CDN; plan de Vercel según el uso (Hobby es no comercial) | Despliegue de la API | Pendiente |
| T10 | Neon | Límites del plan gratuito, driver para funciones serverless, ramas para previews y tests | Base de datos | Después del MVP |
| T11 | Monorepo en Vercel | Dos proyectos sobre el mismo repo con paquetes compartidos: directorio raíz, instalación y CORS entre web y API | Despliegue | Pendiente |
| T12 | Astryx 1.0 | Cuando salga la versión 1.0 de Astryx (Meta): revisar estabilidad, gráficos y herramientas para agentes frente a shadcn/ui | Biblioteca de componentes (ADR 0011) | Pendiente |
| T13 | Token para el PR de documentación | Resuelto en el diseño: la Action `document` hace el push y abre el PR con el secreto `DOCS_PR_TOKEN` (token de grano fino), que sí dispara el CI. Falta crearlo y confirmarlo en la primera corrida | Fase 3 del flujo (ADR 0007) | Falta crear el token |
| T14 | CodeQL y revisión de dependencias en repo privado | Fallan sin GitHub Advanced Security. Opciones: alternativa gratuita, pagar o hacer público el repo | Controles obligatorios (ADR 0008) | Pendiente |
| T15 | Playwright CLI para el dogfooder | Instalar `@playwright/cli`, fijar su versión exacta en `testing.config.json` (`dogfood.playwright_cli`), commitear su skill (`playwright-cli install --skills`) y confirmar que `claude-code-action` la carga y acepta `--model claude-haiku-5-5` | Dogfooder ([[0016-ai-dogfooder]]) | Pendiente |
| T16 | Variables del dogfooder en GitHub | Crear `PROD_URL` (y opcional `DOGFOOD_ASSIGNEE`); medir el costo real por corrida (tokens y minutos) | Dogfooder ([[0016-ai-dogfooder]]) | Pendiente |
| T17 | Versión de Claude Code en el CI | Fijar `@anthropic-ai/claude-code` a una versión exacta con la variable `CLAUDE_CODE_VERSION` (hoy `latest`) y revisar el formato de `--output-format json` (turnos y costo en el resumen) en la primera corrida | Workflows `review`, `dogfood` y `document` ([[0015-pr-review-and-spec-lifecycle]]) | Pendiente |

---
titulo: Temas a investigar (técnica)
tipo: indice
area: proyecto
tags: [tecnica, pendientes]
actualizado: 2026-11-24
responsable: Andrés
relacionados:
  - "[[arquitectura]]"
  - "[[0009-stack-react-fastify-vercel-neon]]"
---

# Temas a investigar (técnica)

Decisiones técnicas que necesitan investigación antes de construir. Cada una se investiga con la skill
`investigar` y termina en un ADR en `decisiones/`.

| # | Tema | Qué tiene que responder | Decide | Estado |
| --- | --- | --- | --- | --- |
| T1 | Servicio de ruteo | Qué servicio calcula distancia y tiempo en auto, bici, a pie y en ómnibus para Uruguay; costo, límites y calidad (OpenRouteService, OSRM, GraphHopper, Google Routes, otros) | Cálculo de distancias | Hecho: [[2026-11-25-ruteo-ciclovias-sintesis]] |
| T2 | Transporte público | Si hay datos abiertos de líneas y horarios (GTFS) y cómo calcular viajes en ómnibus (OpenTripPlanner u otro) | Tiempos en ómnibus | Hecho: [[2026-11-25-transporte-publico-sintesis]] |
| T3 | Datos de ciclovías | Si alcanza con OpenStreetMap o hay datos abiertos oficiales; cómo medir % de recorrido con ciclovía | Factor ciclovías | Hecho: [[2026-11-25-ruteo-ciclovias-sintesis]] |
| T4 | Geocodificación | Cómo convertir direcciones uruguayas en coordenadas (Nominatim, otros) y su precisión | Ingreso de recorridos | Hecho: [[2026-11-25-ruteo-ciclovias-sintesis]] |
| T5 | Carga de datos | Cómo cargar y mantener precios y tarifas fácil: archivos en el repo, planilla, CMS o base de datos | Mantenimiento de datos | Hecho: [[2026-11-25-stack-web-sintesis]] |
| T6 | Framework web y mapas | Stack del frontend, librería de mapas y de gráficos | Web | Hecho: [[2026-11-25-stack-web-sintesis]] |
| T7 | Hosting y costos | Dónde publicar y cuánto cuesta con el tráfico esperado | Despliegue | Hecho: [[2026-11-25-stack-web-sintesis]] |
| T8 | GitHub issues con agentes | Cómo organizar el trabajo en issues (plantillas, labels, milestones) y cómo escribir y resolver issues con agentes de IA | Flujo de trabajo | Hecho: [[2026-11-25-github-issues-sintesis]] |
| T9 | Fastify en Vercel | Cómo se ejecuta Fastify como Vercel Function (adaptador o soporte nativo), límites de duración, arranque en frío y caché de respuestas en la CDN; plan de Vercel según el uso (Hobby es no comercial) | Despliegue de la API | Pendiente |
| T10 | Neon | Límites del plan gratuito, driver para funciones serverless, ramas para previews y tests | Base de datos | Después del MVP |
| T11 | Monorepo en Vercel | Dos proyectos sobre el mismo repo con paquetes compartidos: directorio raíz, instalación y CORS entre web y API | Despliegue | Pendiente |

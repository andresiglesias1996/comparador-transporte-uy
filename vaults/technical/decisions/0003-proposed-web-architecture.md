---
titulo: "ADR 0003: Arquitectura de la web"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[architecture]]"
  - "[[2026-11-25-web-stack-synthesis]]"
  - "[[0004-estimated-bus-v1]]"
  - "[[0005-openrouteservice-routing]]"
  - "[[0009-stack-react-fastify-vercel-neon]]"
---

# ADR 0003: Arquitectura de la web

**Estado:** reemplazada por [[0009-stack-react-fastify-vercel-neon]] el 2026-11-25 (framework, hosting y backend).
Se mantienen Leaflet, Chart.js, los datos en YAML y el motor de cálculo en TypeScript · **Fecha:** 2026-11-25 (propuesta el 2026-11-24)

## Contexto

La web compara 8 medios de transporte sobre los recorridos reales de cada persona. Necesita cargar y mantener precios
fácilmente, calcular distancias y tiempos por medio, y mostrar mucha información clara. La investigación
[[2026-11-25-web-stack-synthesis]] comparó frameworks, mapas, formas de cargar datos y hosting.

## Decisión

| Pieza | Elegido | Motivo |
| --- | --- | --- |
| Framework | Astro | 94% de satisfacción (State of JS 2025); genera sitios estáticos |
| Mapa | Leaflet | 41,7 kB, siete veces más liviano que MapLibre; licencia BSD-2 |
| Gráficos | Chart.js | 69 kB frente a 359 kB de ECharts |
| Datos | YAML/CSV en el repo, validados con JSON Schema en CI | Versionado, revisión por PR, fácil para agentes |
| Hosting | Cloudflare Pages | Sitios estáticos gratis sin límite de tráfico |
| Claves de API | Función serverless de Cloudflare | Una clave en el navegador queda expuesta |
| Motor de cálculo | TypeScript puro en el navegador | Sin backend propio |

## Alternativas descartadas

- **Next.js:** más complejo para un sitio mayormente estático y menor satisfacción (55%).
- **MapLibre GL:** mejor para mapas vectoriales, pero mucho más pesado; se reconsidera si hacen falta.
- **Vercel Hobby:** sus términos lo limitan a uso personal o no comercial.
- **GitHub Pages:** sus límites de uso no permiten negocios en línea.
- **Google Sheets o Supabase para los datos:** útiles si editan personas no técnicas; se reconsideran entonces.

## Consecuencias

- Costo de hosting casi nulo; el límite real es la cuota de ruteo ([[0005-openrouteservice-routing]]).
- Hay que mantener la función serverless que guarda la clave.
- Leaflet se carga solo del lado del cliente.

---
titulo: "ADR 0017: El MVP nivel 1 no tiene API"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-29
responsable: Andrés
relacionados:
  - "[[0009-stack-react-fastify-vercel-neon]]"
  - "[[0005-openrouteservice-routing]]"
  - "[[architecture]]"
  - "[[2026-11-29-vercel-monorepo-synthesis]]"
---

# ADR 0017: El MVP nivel 1 no tiene API

La web del MVP nivel 1 (guía del auto eléctrico, issue #17) se publica sin API propia: los datos van dentro de la web, armados desde
`packages/data` en el build. La API (`apps/api`) aparece recién cuando una funcionalidad necesite un servidor, como el ruteo con la clave
de OpenRouteService, y entra con sus protecciones definidas como requisito.

**Estado:** propuesta · **Fecha:** 2026-11-29 · Cambia [[0009-stack-react-fastify-vercel-neon]] solo en cuándo llega la API.

## Contexto

El ADR 0009 prevé una API Fastify en Vercel desde el MVP. El MVP nivel 1 muestra catálogo, costos de carga, impuestos, instalación y mapa
de cargadores: datos que cambian como mucho una vez por mes y que no necesitan servidor. La persona quiere que la API la use **solo la web**,
no que quede abierta para cualquiera. Un endpoint que llama el navegador de un visitante también lo puede llamar un script: solo se puede
limitar (origen, verificación de navegador como Vercel BotID, límite de pedidos), no cerrar del todo. Sin API, no hay nada expuesto.

## Decisión

- El esqueleto (SPEC-001, issue #19) tiene `apps/web`, `packages/engine` y `packages/data`. No crea `apps/api`.
- El proyecto de Vercel de la API no se usa en el MVP nivel 1.
- La primera SPEC que necesite servidor (ruteo) crea `apps/api` y define, como requisitos y no como recomendaciones:
  que responda solo a la web (origen y verificación de navegador), límite de pedidos por IP, caché en la CDN y que ninguna clave llegue al navegador.
- Para esa SPEC queda lo aprendido en la prueba de despliegue de [[2026-11-29-vercel-monorepo-synthesis]]: la función de Vercel no compila
  el TypeScript de los paquetes internos (hay que compilarlos antes) y `listen` va como en la guía de Vercel.

## Alternativas descartadas

- **API desde el esqueleto, abierta con CORS:** CORS no frena a un script; deja expuesto algo que el MVP no usa.
- **API desde el esqueleto, con Vercel Authentication:** solo la puede llamar quien tiene cuenta en el equipo de Vercel, no los visitantes de la web.

## Consecuencias

- Menos superficie expuesta y menos configuración para el MVP.
- [[architecture]] describe la API como planificada; se actualiza con lo real cuando se implemente.
- El scraping mensual (#16) escribe en `packages/data` por PR; no depende de la API.

---
titulo: "ADR 0009: React + Fastify en Vercel, con PostgreSQL en Neon"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[0003-proposed-web-architecture]]"
  - "[[0005-openrouteservice-routing]]"
  - "[[architecture]]"
  - "[[technical-pending]]"
---

# ADR 0009: React + Fastify en Vercel, con PostgreSQL en Neon

**Estado:** aceptada · **Fecha:** 2026-11-25 · Reemplaza a [[0003-proposed-web-architecture]] (framework, hosting y backend).

## Contexto

La 0003 proponía una web estática sin backend (Astro en Cloudflare Pages) con una sola función para proteger la clave de ruteo.
Se decidió tener frontend y backend propios en el mismo hosting, con base de datos, para el MVP y para crecer después
(caché de rutas, comparaciones guardadas, datos servidos por API).

## Decisión

| Pieza | Elegido |
| --- | --- |
| Frontend | React 19 + Vite + TypeScript (`apps/web`) |
| Backend | Node.js + Fastify + TypeScript, ejecutado como **Vercel Function**, no como servidor permanente (`apps/api`) |
| Hosting | Vercel para ambos: **dos proyectos** vinculados al mismo repo de GitHub |
| Base de datos | PostgreSQL en Neon, **después del MVP** (decidido el 2026-11-25) |
| Repo | Monorepo con npm workspaces |

| Proyecto Vercel | Directorio raíz | URL |
| --- | --- | --- |
| `transport-web` | `apps/web` | Propia |
| `transport-api` | `apps/api` | Propia |

Cada parte tiene su propio despliegue y sus previews por PR.

## Qué se mantiene de decisiones anteriores

- **Motor de cálculo puro** (reglas `R-xx`) en un paquete compartido `packages/engine`: lo usa la web y, si hace falta, la API. Sigue siendo la parte con más tests.
- **Datos con procedencia y vigencia en YAML versionado** (`packages/data`), actualizados por PR: son la fuente de verdad. La API los sirve; Neon no los reemplaza.
- **Leaflet** para el mapa (los gráficos pasaron a Recharts con shadcn/ui, ver [[0011-shadcn-tailwind-components]]), **OpenRouteService** para el ruteo ([[0005-openrouteservice-routing]]).
- La clave de ruteo nunca llega al navegador: la usa la API.

## Para qué se usa cada parte

| Parte | Responsabilidad |
| --- | --- |
| `apps/web` | Formulario de recorridos, mapa, resultados; calcula con `packages/engine` |
| `apps/api` | Proxy de ruteo con la clave, caché de rutas, servir los datos vigentes con su procedencia |
| Caché de rutas en el MVP | Sin base de datos: respuestas de `/rutas` como GET con coordenadas redondeadas y cabeceras de caché para la CDN de Vercel (a verificar en T9) |
| Neon (después del MVP) | Caché persistente de rutas cuando la caché de la CDN no alcance; comparaciones guardadas |

**Neon queda para después del MVP:** el MVP no tiene nada que guardar de forma persistente. Se incorpora cuando la caché de la CDN
no alcance para cuidar la cuota de ruteo o cuando haya comparaciones guardadas.

## Riesgos y lo que falta verificar

- **Vercel Hobby es solo para uso personal o no comercial** (términos de Vercel, ver [[2026-11-25-web-stack-synthesis]]). Si la web tiene fin comercial, hace falta el plan Pro.
- Cómo se ejecuta Fastify como Vercel Function (adaptador o soporte nativo), límites de duración y arranque en frío: a verificar con la documentación oficial.
- Límites del plan gratuito de Neon y el driver recomendado para funciones serverless: a verificar.
- Dos proyectos sobre un monorepo: configurar el directorio raíz y que cada uno instale los paquetes compartidos.
- CORS: la API acepta solo el dominio de la web (y los previews).

Estos puntos quedan como temas T9 a T11 en [[technical-pending]].

## Alternativas consideradas

- **Astro en Cloudflare Pages sin backend** (la 0003): más simple y barata, pero sin base de datos ni API propia.
- **Fastify en un VPS:** servidor siempre encendido; más control, pero hay que mantenerlo. Descartado para el MVP.

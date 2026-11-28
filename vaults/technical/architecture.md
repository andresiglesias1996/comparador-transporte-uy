---
titulo: Arquitectura
tipo: concepto
area: proyecto
tags: [technical, concepto]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[0009-stack-react-fastify-vercel-neon]]"
  - "[[0011-shadcn-tailwind-components]]"
  - "[[0004-estimated-bus-v1]]"
  - "[[0005-openrouteservice-routing]]"
  - "[[technical-pending]]"
  - "[[conventions]]"
  - "[[strategy]]"
---

# Arquitectura

Monorepo con **frontend React 19 + Vite** y **API Fastify** (TypeScript), desplegados como **dos proyectos de Vercel** desde el mismo repo,
sin base de datos en el MVP (**Neon** llega después). El motor de cálculo y los datos son paquetes compartidos.
Decisiones: [[0009-stack-react-fastify-vercel-neon]], [[0004-estimated-bus-v1]] y [[0005-openrouteservice-routing]].
Esta nota es la arquitectura **planificada**: se actualiza con lo real a medida que se implementa (flujo de la ADR 0007).

## Estructura del repo

```
apps/
├── web/          React 19 + Vite + TS · Leaflet · Recharts           → Vercel "transport-web"
└── api/          Fastify + TS como Vercel Function                   → Vercel "transport-api"
packages/
├── ui/           shadcn/ui + componentes propios (ADR 0011)
├── engine/        Reglas R-01 a R-13: funciones puras, sin red ni archivos
└── data/        YAML con procedencia y vigencia + esquema + generador de JSON
```

## Flujo

```
Persona            apps/web (navegador)                 apps/api (Vercel Function)            Servicios
───────            ────────────────────                 ──────────────────────────            ─────────
Marca origen  ─►   Mapa Leaflet + formulario
y destino          (búsqueda por dirección) ──────────►  /direcciones ───────────────────────►  SuDir → Nominatim
                          │
                          ▼
                   Pide rutas por medio ──────────────►  /rutas ── caché CDN ───(si no está)─► OpenRouteService
                   (auto, bici, bici eléctrica, a pie)    (la clave vive acá)                      (api.heigit.org)
                          │
                   Pide datos vigentes ───────────────►  /data (valores con procedencia, de packages/data)
                          │
                          ▼
                   packages/engine calcula R-01 a R-13
                   (ómnibus estimado: R-12)
                          │
                          ▼
                   Resultados: tabla por medio, costo acumulado (Recharts), tiempos,
                   viabilidad con motivo, mapa con rutas y ciclovías
```

## Componentes

### `packages/data`
- Un YAML por tema (`combustibles`, `tarifas-ute`, `omnibus`, `vehiculos`, `impuestos`…) con valor, contexto, fuente, fecha de consulta,
  vigencia y estado de verificación ([[conventions]]). Un esquema los valida en CI.
- Es la fuente de verdad de los valores; se actualiza por PR con el playbook [[update-values]]. Neon no guarda estos datos.

### `packages/engine`
- Funciones puras en TypeScript que implementan R-01 a R-13 de la vault business. Sin dependencias de red, base ni navegador.
- Lo usa la web para calcular. Concentra los tests unitarios, de propiedades y el mutation testing.

### `apps/api` (Fastify como Vercel Function)
- `/rutas`: llama a OpenRouteService con la clave (variable de entorno en Vercel). En el MVP la caché es la CDN de Vercel (GET con coordenadas redondeadas y cabeceras de caché); con Neon pasa a ser persistente.
  Los medios que comparten ruta (autos; bicis) usan la misma.
- `/direcciones`: búsqueda por dirección (SuDir y Nominatim, respetando 1 consulta por segundo).
- `/data`: valores vigentes con su procedencia, generados desde `packages/data`.
- CORS solo para el dominio de la web y sus previews.

### `apps/web` (React 19 + Vite)
- Formulario paso a paso: recorridos → situación → resultados. Ingreso principal: marcar origen y destino en el mapa.
- Resultados: tabla por medio (costo mensual, costo a N años, tiempo semanal, viable sí/no y motivo), gráfico de costo acumulado, mapa con rutas y ciclovías.
- Avisos fijos: supuestos editables, valores `por-revalidar`, IMESI desde 2027, seguridad en moto.

### Neon (PostgreSQL), después del MVP
- Se incorpora cuando la caché de la CDN no alcance o haya comparaciones guardadas (backlog, issue 9). Caché de rutas por origen, destino y perfil redondeados.
- Ramas de Neon para los previews de Vercel y los tests de integración (a verificar, T10).

### Ciclovías
- Capa con los datos abiertos de la Intendencia de Montevideo, completada con OpenStreetMap; el % de recorrido sobre ciclovía se calcula cruzando la ruta en bici con la capa.

## Principios

- El cálculo es determinista, vive en `packages/engine` y está cubierto por tests.
- Los datos están separados del código y siempre tienen procedencia y vigencia.
- Las claves de API nunca llegan al navegador.
- Los servicios externos están detrás de interfaces propias para poder cambiarlos.
- Las direcciones de la persona no se guardan; la caché guarda rutas por coordenadas redondeadas.

## Relacionado en la vault business

- [calculation-rules (business)](obsidian://open?vault=business&file=calculation-rules)
- [transport-modes (business)](obsidian://open?vault=business&file=transport-modes)
- [current-values (business)](obsidian://open?vault=business&file=data%2Fcurrent-values)

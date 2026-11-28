---
titulo: "Ruteo y ciclovías: síntesis"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[2026-11-25-routing-bike-lanes-official]]"
  - "[[2026-11-25-routing-bike-lanes-data]]"
  - "[[2026-11-25-routing-bike-lanes-practice]]"
  - "[[architecture]]"
  - "[[technical-pending]]"
---

# Ruteo y ciclovías: síntesis

**La web es viable con servicios gratuitos para empezar.** OpenRouteService calcula rutas en auto, bici, bici eléctrica
y a pie (2.000 consultas por día gratis), Mapbox da 100.000 consultas por mes gratis, y Montevideo publica las trazas de sus
ciclovías como datos abiertos. El punto débil es **convertir direcciones uruguayas en coordenadas**: OpenStreetMap casi no tiene
direcciones cargadas en Uruguay, así que conviene que la persona marque el punto en el mapa o usar el servicio oficial SuDir.

Notas de los investigadores: [[2026-11-25-routing-bike-lanes-official]] · [[2026-11-25-routing-bike-lanes-data]] · [[2026-11-25-routing-bike-lanes-practice]]

## Servicios de ruteo

| Servicio | Perfiles útiles | Gratis | Límites y condiciones | Fuente |
| --- | --- | --- | --- | --- |
| OpenRouteService (hosted) | Auto, bici, **bici eléctrica**, a pie | 2.000 rutas/día, 40/min | Hasta 6.000 km y 50 puntos por ruta; matriz de 3.500 elementos | [1] [2] |
| OSRM (servidor demo) | Auto, bici, a pie | Solo demostración | Uso intenso prohibido; para producción hay que instalarlo propio | [3] [4] |
| Mapbox Directions | Auto, bici, a pie | 100.000/mes | Geocoding permanente sin tramo gratis (USD 5 por 1.000) | [5] |
| Google Routes | Auto, a pie, bici (cobertura a verificar), transporte público | 10.000/mes | USD 5 por 1.000 hasta 100.000 | [6] [7] |

## Direcciones (geocodificación)

- **Nominatim (OpenStreetMap):** 1 consulta por segundo para toda la app, caché obligatoria, sin autocompletado [8].
- **Cobertura de direcciones de OSM en Uruguay:** la importación de direcciones figura al 0% y sin cambios desde 2019 [9]. Es esperable que falle con direcciones urbanas.
- **SuDir** (Sistema Único de Direcciones, servicio oficial con API REST): existe, pero no se pudieron verificar sus límites ni su precisión [10].
- Google y Mapbox geocodifican, pero no se encontraron mediciones de su precisión en Uruguay.

## Ciclovías

- **Montevideo** publica en su catálogo de datos abiertos las trazas de ciclovías, bicisendas y calles 30 km/h (SHP y TXT, licencia abierta), última actualización abril de 2024 [11].
- La Intendencia informa **unos 78 km** de infraestructura ciclista (mayo de 2026), con meta de ~100 km [12] [13].
- **OpenStreetMap** marca ciclovías de dos formas: vías propias (`highway=cycleway`) y carriles sobre calles (`cycleway=*`). Contar solo las primeras subestima [14] [15].
- Fuera de Montevideo solo hay datos sueltos (Tala, 3,35 km, 2021) [16].
- No se encontró un método verificado para calcular el **% de un recorrido que va por ciclovía**: hay que diseñarlo (cruzar la ruta con las trazas).

## Contradicciones

- Ninguna fuerte. Las cifras de km de ciclovías varían porque mezclan ciclovías, bicisendas y calles compartidas.

## Lo que falta

- Precios de los planes pagos de OpenRouteService.
- Límites y precisión de SuDir.
- Si Google calcula rutas en bici en Uruguay.
- Datos de ciclovías de otros departamentos.

## Propuestas para la base (aplicadas el 2026-11-25)

1. **ADR de ruteo:** OpenRouteService como servicio principal (tiene perfil de bici eléctrica), detrás de la interfaz propia, con caché. Mapbox como alternativa si se superan los límites.
2. **Ingreso de recorridos:** marcar origen y destino en el mapa como opción principal; la búsqueda por dirección como ayuda, probando SuDir antes que Nominatim.
3. **Ciclovías:** cargar las trazas de Montevideo como capa propia y calcular el % de recorrido sobre ciclovía cruzando la ruta con esa capa; completar con OSM fuera de Montevideo.
4. En [[architecture]], marcar que con 2.000 rutas por día y 8 medios hay que cachear y calcular solo los medios que corresponden (por ejemplo, el ómnibus va por otro servicio).

## Fuentes

| # | Fuente | Qué respalda |
| --- | --- | --- |
| 1 | [OpenRouteService: restricciones de la API](https://giscience.github.io/openrouteservice/hosted-api-restrictions) | Límites por ruta y perfiles |
| 2 | [OpenRouteService: preguntas frecuentes](https://giscience.github.io/openrouteservice/frequently-asked-questions) | 2.000/día y 40/min |
| 3 | [OSRM: documentación de la API](https://project-osrm.org/docs/v5.24.0/api/) | Perfiles de OSRM |
| 4 | [Comunidad OSM: límites del OSRM público](https://community.openstreetmap.org/t/osrm-route-api-rate-limit/114082) | Demo sin uso intenso |
| 5 | [Mapbox: precios](https://docs.mapbox.com/accounts/overview/pricing/) | 100.000 gratis por mes |
| 6 | [Google Maps Platform: precios](https://developers.google.com/maps/billing-and-pricing/pricing) | 10.000 gratis por mes |
| 7 | [Google Routes: tipos de vehículo](https://developers.google.com/maps/documentation/routes/vehicles) | Perfiles de Google |
| 8 | [Nominatim: política de uso](https://operations.osmfoundation.org/policies/nominatim/) | 1 consulta por segundo |
| 9 | [OSM Wiki: importación de direcciones de Uruguay](https://wiki.openstreetmap.org/wiki/En:Uruguay/Address_Import) | Direcciones al 0% |
| 10 | [gub.uy: Sistema Único de Direcciones](https://www.gub.uy/infraestructura-datos-espaciales/tramites-y-servicios/servicios/sistema-unico-direcciones-geograficas) | SuDir |
| 11 | [Intendencia de Montevideo: datos abiertos de bicicircuitos](https://ckan.montevideo.gub.uy/dataset/bicicircuitos-bicicletarios) | Trazas de ciclovías |
| 12 | [Cronista: Montevideo ajusta el plan de ciclovías](https://www.cronista.com/uruguay/actualidad-uy/montevideo-ajusta-el-plan-de-ciclovias-y-bicicletas-se-prioriza-la-conexion-entre-el-centro-y-el-cerro/) | 78 km y obras previstas |
| 13 | [Montevideo Portal: casi 80 km de infraestructura](https://www.montevideo.com.uy/Noticias/IM-inauguro-ciclovia-de-la-Rambla-y-destaco-los-casi-80-km-de-infraestructura-para-bicis-uc900941) | Km de ciclovías |
| 14 | [OSM Wiki: Key:cycleway](https://wiki.openstreetmap.org/wiki/Key:cycleway) | Carriles sobre calles |
| 15 | [OSM Wiki: highway=cycleway](https://wiki.openstreetmap.org/wiki/Tag:highway=cycleway) | Vías ciclistas propias |
| 16 | [MTOP: ciclovía en Tala](https://www.gub.uy/presidencia/comunicacion/noticias/ministerio-transporte-obras-publicas-inauguro-ciclovia-tala) | Ciclovías en el interior |

El resto de las fuentes está en cada nota de investigador.

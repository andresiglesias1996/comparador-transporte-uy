---
titulo: "Ruteo y ciclovías: ángulo oficial"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-25-routing-bike-lanes-synthesis]]"
---

# Ruteo y ciclovías: ángulo oficial

Para el ruteo por medio, la documentación oficial de OpenRouteService (ORS) cubre auto, bici, bici eléctrica y a pie, con límites de distancia de 6.000 km por consulta [1]. OSRM es software libre (BSD de 2 cláusulas) con perfiles típicos car, bike y foot [2][3]. Para ciclovías, la Intendencia de Montevideo publica el dataset "Bicicircuitos, bicicletarios" en formato SHP, regenerado a diario, con licencia dag-uy (última actualización del portal: 2024-04-26) [4]. Para geocodificar, la política de Nominatim del OSMF fija un máximo de 1 solicitud por segundo en el servidor público y exige caché y un User-Agent identificable [5].

## Hallazgos

- **ORS, perfiles:** el enum de la API incluye driving-car, cycling-regular, cycling-electric, foot-walking, foot-hiking y wheelchair (fuente: búsqueda, no abierta por separado; ver Limitaciones). La página de restricciones (versión "10.2.0-SNAPSHOT (latest)", sin fecha) indica distancia máxima de direcciones de 6.000 km para foot, cycling y driving, y 50 waypoints por ruta [1].
- **ORS, otros límites:** isócronas de 120 km de rango, 5 ubicaciones y tiempo de rango de 20 h (a pie), 5 h (ciclismo) y 1 h (auto) [1]. Matrix: 3.500 orígenes x destinos por consulta [1]. Son límites técnicos, no precios.
- **OSRM:** el servicio `route` (y `table`, `nearest`, `match`, `trip`, `tile`) usa el perfil fijado al extraer los datos con Lua; los perfiles suministrados son típicamente car, bike o foot [2]. La licencia es BSD de 2 cláusulas [3].
- **Nominatim (geocodificación):** la política dice "No heavy uses (an absolute maximum of 1 request per second)"; "Results must be cached on your side"; y "bulk geocoding of larger amounts of data is not encouraged" [5]. La política aplica solo al servidor público nominatim.openstreetmap.org, no a instancias propias.
- **Nominatim y LLM:** la política pide que los LLM que sugieran el servicio señalen la política de uso y expliquen sus restricciones, y que el código generado por LLM cumpla sus términos [5]. Es relevante si la web usa código asistido por LLM.
- **Google Routes, modos:** DRIVE (default), BICYCLE, WALK, TWO_WHEELER (motocicleta, no bici) y TRANSIT. BICYCLE, WALK y TWO_WHEELER están en beta, y la página exige mostrar un aviso al usuario en esas rutas [6].
- **Google Routes, facturación:** TWO_WHEELER (ruteo para moto) cae en el SKU Enterprise; Compute Routes se factura por request [7]. Los precios por 1.000 requests y el cupo mensual gratuito no aparecen en la página abierta (solo enlaces a listas de precios) [7].
- **Mapbox Directions:** perfiles driving-traffic, driving, walking y cycling. La cycling "prefiere calles con ciclovías" y evita autopistas [8]. No hay perfil de moto ni de bici eléctrica en la página. El precio no se obtuvo (remite a la página de precios) [8].
- **Ciclovías, OSM:** el wiki recomienda etiquetar por lado (cycleway:left, cycleway:right, cycleway:both) en vez de cycleway=*. Valores: lane (carril en la calzada, con pintura), track (separada por cordón u otra barrera), shared_lane (compartida con vehículos), no (sin infraestructura) [9]. Página editada por última vez el 2025-05-02 [9].
- **Ciclovías, Montevideo:** el dataset "Bicicircuitos, bicicletarios, estaciones y talleres de reparación" incluye trazas de bicisendas, ciclovías y calles de 30 km/h, bicicletarios y estaciones Movete. Recursos: SHP (Trayectos de los Bicicircuitos y bicicletarios) y TXT (descripción de campos). Publicado por el Departamento de Movilidad de la Intendencia de Montevideo. Creado el 2023-11-01, última actualización 2024-04-26 [4].
- **Catálogo nacional:** el catálogo de datos abiertos de Uruguay (operado por AGESIC) no mostró conjuntos de datos de ciclovías en la página principal; solo dos aplicaciones de bici ("Montevideo en Bici" y "MVD Bike") [10].

## Contradicciones o dudas

- **ORS, límite de cuota:** la búsqueda indicó un plan gratuito con 2.000 consultas de direcciones por día y 40 por minuto, y 10.000/60 en el plan Collaborative [sin verificar: la página de planes redirigió a una página sin contenido]. No se puede confirmar. Los datos de la página de restricciones (distancia, waypoints) y los de cuota son de tipo distinto y no se contradicen directamente.
- **Google, precios:** no hay precio ni cupo verificado. No se puede comparar costo por request con otros proveedores desde esta fuente.
- **Nominatim, bulk:** la política no prohíbe la geocodificación masiva, la "desalienta" y admite tareas puntuales con reglas extra [5]. Una búsqueda previa describía bloqueos por exceder 1 req/s; no se verificó en la página oficial, que solo habla de desaliento.
- **Mapbox, precio:** el texto de la página menciona "EV Routing Private Preview" y precios bajo contacto con ventas para ese producto; no sirve como precio general [8].

## Limitaciones

- **ORS, planes y precios:** la página de planes redirigió a account.heigit.org, que mostró solo el título. Precios y cuotas quedan sin verificar.
- **ORS, perfil bici eléctrica:** el dato de cycling-electric sale de la búsqueda, no de una página de ORS abierta con su descripción.
- **Google, precios:** la página de facturación no publicó tarifas en la versión leída. Hace falta la página de precios global o la de Uruguay, que no se abrió.
- **Mapbox, precios y límite gratuito:** la página de Directions no dio cifras. Hace falta la página de precios.
- **OSRM, demo público:** la documentación (v5.24.0) y el sitio principal no dicen si el servidor de demo tiene SLA o límite de uso. No se puede afirmar que sirva para producción.
- **Dataset de Montevideo:** el PDF de inventario de datos 2023 no se pudo leer (el texto estaba comprimido). El enlace al dataset se tomó de la página de CKAN.
- **Montevideo, ciclovías de Uruguay en general:** no se verificó un dataset nacional de ciclovías fuera de Montevideo. No hay datos de otros departamentos.
- **Licencia de datos OSM:** no se revisó la licencia ODbL para uso en la web; no es parte de este ángulo.
- **Uruguay en ORS, OSRM, Google y Mapbox:** no se verificó la cobertura de bici, moto o ciclovías de cada servicio dentro de Uruguay.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [OpenRouteService – Hosted API restrictions](https://giscience.github.io/openrouteservice/hosted-api-restrictions) | Límites de directions (6.000 km, 50 waypoints), isócronas (120 km, 20 h/5 h/1 h), matrix (3.500) | Sin fecha (versión 10.2.0-SNAPSHOT) | 2026-11-25 |
| 2 | [OSRM – API docs v5.24.0](https://project-osrm.org/docs/v5.24.0/api/) | Servicios de la API y perfiles car/bike/foot | Versión v5.24.0 (sin fecha) | 2026-11-25 |
| 3 | [OSRM – sitio principal](https://project-osrm.org/) | Licencia BSD de 2 cláusulas | Sin fecha | 2026-11-25 |
| 4 | [Montevideo CKAN – Bicicircuitos, bicicletarios](https://ckan.montevideo.gub.uy/dataset/bicicircuitos-bicicletarios) | Contenido del dataset, SHP/TXT, licencia dag-uy, fechas, publicador | 2024-04-26 (última actualización) | 2026-11-25 |
| 5 | [Nominatim Usage Policy (OSMF)](https://operations.osmfoundation.org/policies/nominatim/) | Máximo 1 req/s, caché, User-Agent, desaliento de bulk, cláusula LLM | Sin fecha | 2026-11-25 |
| 6 | [Google Routes – Available vehicle types](https://developers.google.com/maps/documentation/routes/vehicles) | Modos DRIVE, BICYCLE, WALK, TWO_WHEELER, TRANSIT; beta y aviso obligatorio | Sin fecha | 2026-11-25 |
| 7 | [Google Routes – Usage and billing](https://developers.google.com/maps/documentation/routes/usage-and-billing) | SKUs Essentials/Pro/Enterprise; TWO_WHEELER en Enterprise; facturación por request | Sin fecha | 2026-11-25 |
| 8 | [Mapbox – Directions API](https://docs.mapbox.com/api/navigation/directions/) | Perfiles driving-traffic, driving, walking, cycling; sin moto ni e-bike | Sin fecha | 2026-11-25 |
| 9 | [OSM Wiki – Key:cycleway](https://wiki.openstreetmap.org/wiki/Key:cycleway) | Etiquetado cycleway:left/right/both; valores lane, track, shared_lane, no | 2025-05-02 (última edición) | 2026-11-25 |
| 10 | [Catálogo de Datos Abiertos de Uruguay](https://catalogodatos.gub.uy/) | Sin datasets de ciclovías en la portada; apps "Montevideo en Bici" y "MVD Bike" | Sin fecha | 2026-11-25 |


---
titulo: "Ruteo y ciclovías: datos"
tipo: investigacion
area: tecnica
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-25-routing-bike-lanes-synthesis]]"
  - "[[architecture]]"
  - "[[0003-proposed-web-architecture]]"
  - "[[technical-pending]]"
---

# Ruteo y ciclovías: datos

La Intendencia de Montevideo informa **78 km** de ciclovías/infraestructura ciclista actuales (notas de prensa de mayo de 2026) [1][2]. El desglose oficial más antiguo que encontramos (diciembre de 2022: 10,49 km de ciclovías y 42,20 km de bicisendas) aparece solo en un buscador; no pudimos abrir el PDF, así que queda sin verificar. Para el costo de ruteo, Google Maps Platform cobra por encima de 10.000 solicitudes mensuales gratis y Mapbox tiene 100.000 gratis en Directions [5][6]. Nominatim (OSM) fija un máximo de 1 solicitud por segundo en su servidor público [7]. **No encontramos cifras verificadas de precisión del geocoding para Uruguay.**

## Hallazgos

- **Ciclovías de Montevideo, cifra actual:** 78 km de "ciclovías" según la Intendencia (la nota no separa bicisendas). Obras proyectadas: 22, con un total cercano a 100 km al final del período. Publicado el 5 de mayo de 2026. [1][2]
- **Ciclovías de Montevideo, desglose oficial de 2022 (sin verificar):** según un resultado de buscador, el Observatorio de Movilidad reporta 10,49 km de ciclovías, 42,20 km de bicisendas y 15,10 km de zona 30 a diciembre de 2022, con la advertencia de que pueden duplicarse tramos. No abrimos el PDF original, por lo que no lo usamos como dato verificado.
- **Ciclovía al oeste (Cerro–Centro):** en proyecto, de unos 10,5 km según Cronista y de unos 11 km según El Observador (mayo de 2026). La construcción comenzaría en 2026 y el trazado final aún no está validado. [1][2]
- **Cifra de 2024:** 77,3 km de infraestructura ciclovial, con la ciclovía de la Rambla de 4,7 km, según Montevideo Portal (21 de septiembre de 2024). No da desglose. [4]
- **Ciclovías en Canelones:** una ciclovía en Tala de 3.350 m, inaugurada el 21 de diciembre de 2021 por el MTOP. Es el único dato de Canelones que verificamos y tiene casi cuatro años. [8]
- **Maldonado, Salto, Paysandú, Rivera:** no encontramos cifras oficiales de km de ciclovías. Solo aparecen rutas de usuarios en Bikemap, que no son infraestructura oficial (no abiertas, sin verificar). [sin fuente abierta]
- **Cobertura de OpenStreetMap en Uruguay:** no encontramos estadísticas de cobertura de calles ni de ciclovías. La página de la comunidad (ES:WikiProject Uruguay, última edición del 21-06-2025) tiene como secciones "proyectos" y "estado del mapeo", pero no trae cifras. [9]
- **Import de direcciones en OSM (Uruguay):** el objetivo es actualizar direcciones de edificios o lotes en áreas urbanas con datos de la IDE (modelo de direcciones de AGESIC, base del Correo Uruguayo) verificados a mano. Hay 3.778 tareas en 19 departamentos, todas con 0% completado. La página indica "THIS PAGE IS CURRENTLY BEING UPDATED" y su última edición es de octubre de 2019. El avance real es desconocido. [10]
- **Dato abierto oficial de direcciones:** el Sistema Único de Direcciones (SuDir), Decreto 160/022, tiene servicios REST en direcciones.ide.uy. Incluye nomenclatura oficial de calles, puntos notables, números de puerta y un identificador único, todo geolocalizado. La página no da cifras de cobertura ni de precisión. [11]
- **Dato abierto de ciclovías (Montevideo):** según el inventario de datos 2023 (resultado de buscador), existe un dataset "Bicicircuitos, bicicletarios, estaciones y talleres de reparación" con ciclovías, bicisendas y calles de 30 km/h. La página del catálogo que intentamos abrir dio 404, así que no lo verificamos. [sin fuente abierta]
- **Costo de ruteo, Google Maps Platform (USD por 1.000 eventos):** Directions (Legacy) Essentials: cupo mensual 10.000; 0–100.000 a USD 5,00; 100.001+ a USD 4,00. Routes API Essentials: lo mismo. Routes Pro: cupo 5.000, USD 10,00 y 8,00. Geocoding (Places API New, Essentials): cupo 10.000, USD 5,00 y 4,00. La página no muestra fecha. [5]
- **Costo de ruteo, Mapbox (USD por 1.000 solicitudes):** Directions: gratis hasta 100.000 al mes; 100.001–500.000 a USD 2,00; 500.001–1.000.000 a USD 1,60. Matrix (por elemento): gratis hasta 100.000; 100.001–500.000 a USD 2,00. Geocoding temporal: gratis hasta 100.000; 100.001–500.000 a USD 0,75. Geocoding permanente: sin tramo gratis, USD 5,00 hasta 500.000. La página tiene fecha de modificación 2026-11-10 (no de vigencia). [6]
- **Límites de OpenRouteService (ORS):** la FAQ indica un límite por defecto de 2.000 solicitudes diarias y 40 por minuto para Directions, en ventana deslizante. La cuota diaria se reinicia 24 h después de la primera solicitud. Al superar la diaria, la respuesta es 403; al superar la de minuto, 429. [12]
- **Límite de Nominatim (OSMF):** el máximo es 1 solicitud por segundo para la suma de todos los usuarios de la aplicación. Hay que enviar un User-Agent propio y cachear. El geocoding masivo no se fomenta; las tareas puntuales se permiten con un solo hilo y, si duran más de un día o se repiten, un máximo de 4 solicitudes por minuto. La política no fija cuota diaria. Las instancias autoalojadas no están sujetas a la política. [7]

## Contradicciones o dudas

- **Montevideo: 78 km (2026) vs 10,49 km de ciclovías + 42,20 km de bicisendas (2022, sin verificar).** Son métodos distintos: la nota de 2026 usa "infraestructura" total y el informe de 2022 separa tipos y, según el buscador, advierte doble conteo. Si la web muestra un total de km, hay que definir qué incluye.
- **Cifras de prensa de la misma administración:** 77 km (abril 2026, citada en buscador), 77,3 km (2024) y 78 km (mayo 2026). Pueden ser redondeos del mismo dato. [1][4]
- **Ciclovía al oeste:** 10,5 km (Cronista) vs 11 km (El Observador). El trazado aún no está validado. [1][2]
- **Mapbox Geocoding:** hay dos productos (temporal y permanente) con precios y reglas distintas. El temporal no permite almacenar resultados; el permanente sí, y cobra desde el primer request. Si la web cachea direcciones, el costo cambia. [6]
- **ORS, cupo diario:** la FAQ indica 2.000 por día para Directions. Un foro (resultado de buscador, no abierto) reporta el error de cuota con cerca de 377 solicitudes, y otra cifra de búsqueda habla de 10.000 diarios / 60 por minuto en otro plan. No sabemos cuál aplica a un plan vigente. [12]

## Limitaciones

- **Precisión del geocoding en Uruguay:** no encontramos estudios ni cifras de precisión o tasa de acierto para Uruguay o Montevideo, ni de OSM, Google ni del SuDir. Sin verificar. Una validación propia haría falta (muestra de direcciones contra GPS o contra SuDir).
- **Cobertura de OSM en Uruguay (calles y ciclovías):** no hay estadísticas verificadas. La consulta Overpass que intentamos (conteo de `highway=cycleway` en Montevideo) devolvió HTTP 400, así que no obtuvimos números propios.
- **PDF de la Intendencia (longitud de ciclovías, 2022) y modelo técnico del SuDir:** los PDF llegaron como contenido comprimido ilegible para la herramienta. El dato de 2022 viene solo de un resultado de buscador.
- **Página de planes de ORS:** redirige a account.heigit.org/info/plans, que devolvió solo el título. Los precios de los planes de pago de ORS no están verificados.
- **Página de Swagger del SuDir:** solo devolvió el título. No pudimos ver endpoints, parámetros ni límites del servicio direcciones.ide.uy.
- **Catálogo de datos de la Intendencia (ckan):** la página del dataset dio 404. No confirmamos licencia ni fecha de actualización del dataset de bicicircuitos.
- **Google Directions:** la página de precios no tiene fecha visible. Revisar antes de publicar.
- **Referencia externa (no usada como respuesta):** un estudio de geocodificadores en salud (Google vs OSM) en otros países no se pudo abrir (error de conexión). No se usa.
- **Costos de otros proveedores (HERE, TomTom, OSRM autoalojado, ORS planes de pago):** no investigados en este ángulo.
- **Costos en moneda local:** los precios de Google y Mapbox están en USD, la moneda que publican. No se convirtieron a UYU.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Montevideo ajusta el plan de ciclovías (Cronista Uruguay)](https://www.cronista.com/uruguay/actualidad-uy/montevideo-ajusta-el-plan-de-ciclovias-y-bicicletas-se-prioriza-la-conexion-entre-el-centro-y-el-cerro/) | 78 km actuales; 22 obras; ~100 km final; ciclovía Cerro–Centro ~10,5 km | 2026-05-05 | 2026-11-25 |
| 2 | [Intendencia de Montevideo comenzará este año la construcción de la ciclovía al oeste (El Observador)](https://www.elobservador.com.uy/nacional/intendencia-montevideo-comenzara-este-ano-la-construccion-la-ciclovia-al-oeste-que-unira-el-cerro-18-julio-n6042578) | 78 km actuales; 100 km al final del período; ciclovía ~11 km; obra en 2026 | 2026-05-04 | 2026-11-25 |
| 4 | [IM inauguró ciclovía de la Rambla y destacó los "casi 80 km" (Montevideo Portal)](https://www.montevideo.com.uy/Noticias/IM-inauguro-ciclovia-de-la-Rambla-y-destaco-los-casi-80-km-de-infraestructura-para-bicis-uc900941) | 77,3 km de infraestructura ciclovial; Rambla 4,7 km | 2024-09-21 | 2026-11-25 |
| 5 | [Google Maps Platform, precios](https://developers.google.com/maps/billing-and-pricing/pricing) | Directions y Routes Essentials/Pro, Geocoding: cupos y precios en USD por 1.000 | Sin fecha visible | 2026-11-25 |
| 6 | [Mapbox, pricing](https://docs.mapbox.com/accounts/overview/pricing/) | Free tier 100.000 Directions/Geocoding/Matrix; tramos en USD por 1.000 | 2026-11-10 (dateModified) | 2026-11-25 |
| 7 | [Nominatim Usage Policy (OSMF)](https://operations.osmfoundation.org/policies/nominatim/) | 1 solicitud/s; User-Agent; caché; geocoding masivo no permitido; 4/min en tareas largas | Vigente (sin fecha visible) | 2026-11-25 |
| 8 | [Ciclovía en Tala, MTOP (gub.uy)](https://www.gub.uy/presidencia/comunicacion/noticias/ministerio-transporte-obras-publicas-inauguro-ciclovia-tala) | Ciclovía de 3.350 m en Tala | 2021-12-21 | 2026-11-25 |
| 9 | [ES:WikiProject Uruguay (OSM wiki)](https://wiki.openstreetmap.org/wiki/Uruguay) | Página de proyecto OSM; sin cifras de cobertura | 2025-06-21 (última edición) | 2026-11-25 |
| 10 | [En:Uruguay/Address Import (OSM wiki)](https://wiki.openstreetmap.org/wiki/En:Uruguay/Address_Import) | Objetivo del import, fuente IDE/Correo, 3.778 tareas en 19 deptos, 0% completado | 2019-10-13 (última edición) | 2026-11-25 |
| 11 | [Sistema Único de Direcciones (SuDir), gub.uy](https://www.gub.uy/infraestructura-datos-espaciales/tramites-y-servicios/servicios/sistema-unico-direcciones-geograficas) | Decreto 160/022; servicios REST en direcciones.ide.uy; sin cifras de precisión | Sin fecha visible (decreto 2022) | 2026-11-25 |
| 12 | [OpenRouteService, FAQ](https://giscience.github.io/openrouteservice/frequently-asked-questions) | Directions: 2.000/día y 40/min por defecto; reinicio 24 h; códigos 403 y 429 | Sin fecha visible | 2026-11-25 |

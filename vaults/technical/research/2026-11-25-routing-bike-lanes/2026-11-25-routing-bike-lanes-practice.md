---
titulo: "Calcular rutas en bici, auto y a pie y detectar ciclovías: práctica (proyectos, problemas y caché)"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-25-routing-bike-lanes-synthesis]]"
---

# Calcular rutas en bici, auto y a pie y detectar ciclovías: práctica

Para el proyecto (Uruguay) no encontramos una app o web de movilidad uruguaya que publique cómo calcula rutas ni qué servicio de ruteo usa. El dato práctico más importante es de política de uso: el servidor público de OSRM es solo demo y prohíbe uso intenso, y el de Nominatim exige 1 solicitud por segundo, caché obligatoria y prohíbe el autocompletado; por eso la web necesita caché y, para geocodificar, un proveedor propio o de pago. Para ciclovías, la Intendencia de Montevideo informa 78 km de ciclovías (mayo de 2026, nota de prensa) [7], pero el dato de porcentaje por recorrido no está publicado como dato descargable y no encontramos ningún tutorial de cálculo de porcentaje.

## Hallazgos

- **Uso intenso del OSRM público no permitido.** El responsable de OSRM respondió en un foro que el servidor de demo "is only a demo service meant to showcase the capabilities of the router", que su política "does forbid heavy usage" y que una app que llama cada 3 a 5 segundos "falls under very heavy usage". Recomienda instalar el software propio o usar un proveedor comercial. Fecha del post: 2024-06-03. [1]
- **Nominatim: límite y caché.** La política de uso fija "an absolute maximum of 1 request per second" por sitio o aplicación; los trabajos batch que duran más de un día o se repiten se limitan a 4 solicitudes por minuto; los resultados "must be cached on your side". Una app con geocodificación periódica se considera "bulk geocoding" ("strongly discouraged"). [2]
- **Nominatim: sin autocompletado y con identificación.** La política prohíbe el autocompletado ("Auto-complete search is forbidden") y exige un User-Agent o Referer que identifique la aplicación: "stock User-Agents as set by http libraries will not do". Esto condiciona un campo de dirección en la web estática, que no debería llamar directo al servicio con cada tecla. [2]
- **Overpass API (OSM): 429 y 504.** Los límites son por usuario, normalmente por IP; las solicitudes denegadas responden HTTP 429 y las que exceden tiempo o memoria, HTTP 504. El uso esperado es de "about 10000 requests per day" y menos de "about 1 GB per day". Para uso frecuente, la página indica que "Heavy users easily can set up their own instance" y que para apps "only running your own instance sustainably serves your mission". Sobre reintentos, la página pide esperar 15 segundos antes de reenviar, no reintentar en bucle. [5]
- **ORS hospedado: cuotas por solicitud, no por día.** Límites de la API hospedada (versión 10.2.0-SNAPSHOT): direcciones para pie, bici y auto hasta "6.000 km" por ruta, hasta "50" waypoints y "3" alternativas; matriz de "3.500 (e.g. 50 x 50) per request", o "25" con argumentos dinámicos. La página no informa cuotas diarias ni reglas de caché. [3]
- **ORS: el límite de tasa lo maneja el cliente.** En el foro de ORS, un usuario que pedía matrices de 150×150 superó el límite; los mantenedores respondieron que el manejo de tasas debe estar en el cliente (reintentos con espera) o que se puede instalar una instancia propia con Docker. Ningún post da un número de límite por minuto o por día. Fechas: 2024-05 a 2024-09. [6]
- **Etiquetado de ciclovías en OSM: la mayoría no es `highway=cycleway`.** La wiki indica que `highway=cycleway` es una vía separada para bicicletas, pero que la infraestructura que es "an inherent part of a road" no debería tener una vía propia; en ese caso se agrega `cycleway=*` a la vía `highway=*` existente. Un cálculo que sume solo `highway=cycleway` subestimaría la ciclovía sobre calzada. [4]
- **Cálculo del porcentaje: no hay tutorial verificado.** No encontramos una guía que explique cómo calcular el porcentaje de un recorrido en ciclovía. El método lógico (sumar la longitud de tramos con infraestructura ciclista y dividir por la longitud total) es razonamiento propio, sin verificar. Requiere: (a) cruzar la ruta con las vías OSM, incluyendo `cycleway=*`; (b) decidir qué cuenta como ciclovía (pista separada, carril pintado, calle 30); (c) medir sobre la geometría de la ruta, no sobre la ruta simplificada. [4]
- **Montevideo: 78 km de ciclovías según la Intendencia (vía nota de prensa).** Según una nota de prensa de mayo de 2026, la ciudad tiene "78 kilómetros de ciclovías" y, con 22 obras proyectadas, llegaría a "cercano a los 100 kilómetros". La prioridad es una ciclovía entre el Cerro y el Centro de unos "10,5 kilómetros". [7]
- **Datos oficiales de ciclovías: en Montevidata, sin descarga de la capa.** La sección de movilidad activa de Montevidata tiene un mapa de infraestructura (ciclovías, bicisendas, zona 30, bicicletarios) pero no ofrece enlace de descarga; el cuadro de km y porcentajes es una imagen, y solo hay tablas de conteos (`.ods` y CKAN de conteo de ciclovía). Para obtener la capa georreferenciada hay que consultar el catálogo CKAN de la Intendencia o pedirla. [8]
- **Montevideo en bici: no sirve como fuente de rutas.** La app oficial (solo iPhone, versión 1.0.6 de 2023-05-30) registra kilómetros recorridos y reporta incidentes; no planifica rutas ni publica la red. Tiene una reseña de 1 estrella que dice que "solo queda cargando". [9]
- **OSM de Uruguay: red vial completa, ciclovías sin datos.** La wiki del proyecto OSM de Uruguay indica "Road network: 100% Ruteables (Faltan algún detalle de carriles y velocidad maxima)", pero no tiene ninguna entrada sobre ciclovías. La última edición citada es de 2026-11-04. [10]
- **Importación de direcciones de Uruguay: incompleta y sin actualizar.** El proyecto de importación de direcciones urbanas (datos de Correo Uruguayo y la IDE, con autorización de AGESIC) tiene 19 tareas por departamento (incluido Montevideo) y, en la captura de la página, 0,00% completado. La página se editó por última vez en 2019-10-13 y dice "CURRENTLY BEING UPDATED". Las direcciones que faltan en OSM pueden fallar en el geocoder. [11]

## Contradicciones o dudas

- **Porcentaje de ciclovía en Montevideo.** Un documento de la Intendencia (`longitudcicloviasbicisendasyzona30_1.pdf`) figura en búsquedas con cifras por tipo de infraestructura (ciclovías, bicisendas y zona 30). No pudimos leer el PDF (texto comprimido), así que esas cifras no se usan y no sabemos si su fecha corresponde a la cifra de 78 km de 2026.

## Limitaciones

- **Apps y webs uruguayas de ruteo.** No encontramos ninguna app o web de movilidad uruguaya que describa cómo calcula rutas o qué servicio usa. La búsqueda encontró Bikemap y Komoot (rutas comunitarias, no ruteo propio) y MVD BIKE (app de otro desarrollador; no verificamos su método). No se usan como fuentes de práctica.
- **Experiencias de la región.** Encontramos Mapas Bogotá Bici (Colombia), que calcula rutas y tiempos, pero no abrimos su documentación; no se usa como dato. No hay referencias verificadas de otros proyectos regionales.
- **Límites de OSRM público.** No hallamos el número de solicitudes del servidor demo de OSRM ni su política escrita; la única referencia es el foro (2024-06-03).
- **Límites de ORS.** No hay cuota por minuto ni por día publicada en la página abierta. La cuota del servicio hospedado depende de la suscripción, y no la verificamos.
- **Geocoder de Uruguay.** No encontramos problemas documentados y actuales de geocodificación de direcciones uruguayas (Nominatim o proveedores) ni informes de calidad de datos. El dato de la importación de direcciones es de 2019.
- **Datos de ciclovías Montevideo.** La capa georreferenciada de ciclovías existe según una inventario de datos de 2023 y una nota del BID, pero no pudimos abrir ni la nota del BID (error 503) ni el inventario (PDF no abierto), así que no verificamos su formato ni su licencia.
- **Cálculo de porcentaje.** No hallamos un tutorial. El método es razonamiento propio, sin verificar.
- **Nota de Montevideo.** Usamos la cifra de la nota periodística (fecha 2026-05-05); no verificamos el dato de origen en la Intendencia.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Community OSM: OSRM Route API rate limit](https://community.openstreetmap.org/t/osrm-route-api-rate-limit/114082) | Servidor demo de OSRM solo demo; uso intenso prohibido; alternativas propias o comerciales | 2024-06 | 2026-11-25 |
| 2 | [Nominatim Usage Policy (OSMF)](https://operations.osmfoundation.org/policies/nominatim/) | 1 req/s; 4 req/min en batch; caché obligatoria; sin autocompletado; User-Agent identificable | Sin fecha en la página | 2026-11-25 |
| 3 | [ORS hosted API restrictions (giscience.github.io, redirección desde openrouteservice.org/restrictions)](https://giscience.github.io/openrouteservice/hosted-api-restrictions) | Límites por solicitud: 6.000 km; matriz 3.500 por solicitud; 50 waypoints; sin cuota diaria publicada | Versión 10.2.0-SNAPSHOT, sin fecha | 2026-11-25 |
| 4 | [OSM Wiki: Tag:highway=cycleway](https://wiki.openstreetmap.org/wiki/Tag:highway=cycleway) | highway=cycleway es vía separada; infraestructura en calzada se etiqueta cycleway=* en la vía de la calle | Sin fecha en la página | 2026-11-25 |
| 5 | [Overpass API: Common Usage Guidelines](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html) | Límites por IP, 429 y 504; ~10.000 solicitudes/día; reintento tras 15 s; "running your own instance" | Sin fecha en la página | 2026-11-25 |
| 6 | [ORS forum: Rate limiter help](https://ask.openrouteservice.org/t/rate-limiter-help/6109) | Manejo de límites en el cliente; instalar instancia propia; sin cifra publicada | 2024-05 a 2024-09 | 2026-11-25 |
| 7 | [Cronista: Montevideo ajusta el plan de ciclovías](https://www.cronista.com/uruguay/actualidad-uy/montevideo-ajusta-el-plan-de-ciclovias-y-bicicletas-se-prioriza-la-conexion-entre-el-centro-y-el-cerro/) | 78 km de ciclovías en Montevideo; ~100 km con 22 obras; tramo Cerro–Centro ~10,5 km | 2026-05-05 | 2026-11-25 |
| 8 | [Montevidata: Movilidad activa](https://montevidata.montevideo.gub.uy/movilidad/movilidad-activa) | Mapa de infraestructura sin descarga; km en imagen; tablas de conteo en .ods y CKAN | Sin fecha en la página | 2026-11-25 |
| 9 | [App Store: Montevideo en bici](https://apps.apple.com/uy/app/montevideo-en-bici/id6445925613?l=es-MX) | Solo registra km e incidentes; sin planificación de rutas; versión 1.0.6 | 2023-05-30 | 2026-11-25 |
| 10 | [OSM Wiki: ES:WikiProject Uruguay](https://wiki.openstreetmap.org/wiki/ES:WikiProject_Uruguay) | Red vial "100% Ruteables"; sin datos de ciclovías | Última edición 2026-11-04 (según la página) | 2026-11-25 |
| 11 | [OSM Wiki: En:Uruguay/Address Import](https://wiki.openstreetmap.org/wiki/En:Uruguay/Address_Import) | Importación de direcciones: 19 tareas, 0,00% completado; origen Correo Uruguayo e IDE | Última edición 2019-10-13 | 2026-11-25 |


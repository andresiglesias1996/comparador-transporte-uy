---
titulo: "Calcular viajes en ómnibus: ángulo oficial"
tipo: investigacion
area: dominio
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-25-public-transport-synthesis]]"
---

# Calcular viajes en ómnibus: ángulo oficial

Montevideo publica datos abiertos del STM (licencia dag-uy): horarios teóricos por parada, paradas en shapefile y viajes validados por línea. No se verificó un feed GTFS oficial de ómnibus urbanos: la Intendencia lo anunció en 2013, pero no hay constancia de que exista hoy. El tiempo real (posición de buses y tiempo de arribo) lo usa la app Cómo Ir, pero no se encontró una API pública documentada. Google Routes API admite el modo `TRANSIT`, aunque no se verificó que Uruguay tenga cobertura de tránsito.

## Hallazgos

- **Horarios teóricos por parada (STM, Montevideo).** CSV en ZIP con cada pasada: tipo de día (1 hábil, 2 sábado, 3 domingo), código de variante, frecuencia (hora de salida del recorrido, formato hmm0), código de parada, ordinal dentro del recorrido, hora de paso (formato hmm) y bandera de día anterior. No trae coordenadas ni campo de línea explícito: la línea se deduce del código de variante. Los horarios son estimaciones. Última actualización 2025-08-04; se actualiza diariamente; licencia dag-uy. [1][2]
- **Variantes circulares.** Hay un juego aparte de horarios por parada para variantes circulares, con su propio diccionario de campos. [1]
- **Paradas y puntos de control (IdeM, Servicio de Geomática).** Shapefiles de puntos con las paradas (capa v_uptu_paradas) y los puntos de control de horario, en descarga BIN. Creado 2023-11-01, última actualización 2024-05-10, licencia dag-uy. La página no indica la fecha de referencia de los datos. [3]
- **Recorridos de líneas: fuente vigente distinta.** El recurso de recorridos de ese mismo juego (v_uptu_lsv) se eliminó en 2013 por usar un modelo en desuso. La página remite al juego "Líneas de ómnibus, origen y destino" (BIN, SHP, TXT; licencia dag-uy). Sus "cambios recientes" son de 2014 y no muestra fecha de actualización. [3][4]
- **Viajes validados por línea (STM).** Datos de las máquinas de validación desde octubre de 2020, con carga mensual a mes vencido. Incluye empresa, línea, variante, día y hora, y ascensos por parada. Formatos CSV, CSV ZIP y un ODS con el diccionario de atributos. Última actualización 2026-11-12; licencia dag-uy. Sirve para estudiar demanda, no para horarios de viaje. [5]
- **Tiempo real (IdeM).** Desde 2016 la Intendencia recibe en su centro de cómputos la ubicación de los buses y calcula con ella los tiempos de arribo (TEA). Se muestran en la app Cómo Ir (iOS y Android) y en una versión web. La nota no describe descarga ni API. [6]
- **Cortes de tiempo real (agosto 2025).** La Intendencia atribuyó problemas de localización a la baja de radiobases 2G de Antel. Afectó a unidades de Coetc, Ucot, Copsa y Casanova, que dejaron de transmitir posición y horarios. Según la IM, la solución definitiva se previó para fin de 2025, y la actualización de equipos a bordo terminaba en diciembre de 2025. El tiempo real puede faltar en algunas líneas. [7]
- **Catálogo de datos abiertos de Montevideo.** Con la palabra "paradas" aparecen cuatro juegos: horarios por parada, paradas y recorridos, viajes validados y proximidad (GPKG). Ninguno de los recursos listados es GTFS, GeoJSON ni una API de tiempo real. [4]
- **OpenTripPlanner (OTP 2.x, documentación oficial).** Planificador multimodal de código abierto. Importa GTFS y NeTEx y los convierte a su modelo interno. Puede recibir GTFS-RT. Según la configuración de build, el archivo GTFS debe terminar en .zip y contener "gtfs" en el nombre (sin distinguir mayúsculas). Las opciones de fecha y de updaters no se pudieron leer en la página consultada. [8][9]
- **Google Routes API, modo TRANSIT.** `allowedTravelModes` acepta BUS, SUBWAY, TRAIN, LIGHT_RAIL y RAIL. La hora de salida o llegada puede estar entre 7 días atrás y 100 días adelante. La página dice que la funcionalidad varía según la región, que no admite waypoints intermedios y que devuelve `transitFare` solo si puede determinarla para todos los tramos. No indica la moneda. [10]
- **Cobertura de Google Routes en Uruguay.** La página de cobertura por país se abrió (la búsqueda indica última actualización 2026-03-31), pero el contenido obtenido no trae la tabla; solo enlaza a páginas de dos ruedas y peajes. No se verificó si Uruguay tiene cobertura de tránsito. [11]
- **Precio de Google Routes con TRANSIT.** La página de facturación no menciona TRANSIT en Compute Routes ni publica precios por 1.000 solicitudes. Compute Routes se factura por solicitud, en tiers Essentials, Pro y Enterprise, según las funciones usadas. [12]

## Contradicciones o dudas

- **GTFS de Montevideo.** En 2013 la Intendencia dijo, en un correo de la lista talk-uy de OpenStreetMap, que publicar en GTFS "lo tenemos agendado". Ese correo no se abrió como fuente verificada, y no se encontró ningún recurso GTFS en el catálogo. La existencia de un GTFS vigente queda sin verificar.
- **Licencia.** Los datos figuran como dag-uy. Un correo de 2012 (no abierto) dice que son de dominio público por resolución municipal. Hay que confirmar la licencia antes de redistribuir.
- **Horarios "por parada" frente a "por punto de control".** El catálogo tiene horarios por parada y también por punto de control. No se verificó cuál sirve para calcular un trayecto.
- **Recorridos viejos frente a vigentes.** El recurso de recorridos del juego de 2023 se retiró en 2013 y la página remite a un juego de 2014. No queda claro si las geometrías de "Líneas de ómnibus, origen y destino" están al día.
- **Cobertura de Google en Uruguay.** Ni la búsqueda ni la página de cobertura confirman transit en Uruguay. Hasta verificarlo, no se puede asumir que Google Routes devuelva rutas de ómnibus en Montevideo.

## Limitaciones

- **Tabla de cobertura de Google Routes.** La página abierta no incluyó la tabla por país, así que no se pudo confirmar la fila de Uruguay.
- **Precios de Google por TRANSIT.** No se encontró el precio por 1.000 solicitudes para TRANSIT ni la moneda de las tarifas devueltas. Quedan como TODO.
- **Estructura tarifaria del STM.** Se intentó abrir el PDF de la estructura tarifaria de la Intendencia (montevideo.gub.uy, estructuratarifariadetpvigente.pdf). El PDF viene comprimido y no se pudo leer. Montos de boleto y reglas de transbordo quedan sin verificar; hay que consultar la página oficial de la IM o de la STM.
- **Rutas de los archivos.** La página del juego de horarios apunta a datos-abiertos.montevideo.gub.uy, y el diccionario de campos se abrió desde esa URL. Las páginas de montevideo.gub.uy de esos juegos devolvieron 404, así que se usó el portal CKAN.
- **Catálogo nacional (MTOP).** Un documento de preguntas y respuestas del desafío MTOP dice que el dataset de horarios de ómnibus del MTOP está en catalogodatos.gub.uy, con líneas y horarios autorizados para ciertas localidades. No se pudo abrir: la URL del catálogo devolvió 404. No se encontró un GTFS del MTOP. Queda sin verificar.
- **Ómnibus interdepartamentales y metropolitanos.** No se investigó la cobertura de líneas fuera de Montevideo. Las bases del MTOP mencionan formatos CSV o TXT para líneas interdepartamentales, pero no se abrieron.
- **Tiempo real: API.** No se encontró documentación pública de una API de tiempo real de la IM. Un servidor MCP de terceros (mcp-stm-montevideo) aparece en búsquedas, pero no es fuente oficial y no se usó.
- **Homónimos.** Los resultados de GTFS-RT, la API i3 y stm.info corresponden a la STM de Montreal y se descartaron.
- **Fechas de los datos.** El juego de paradas no indica fecha de referencia y el de horarios no especifica su cobertura temporal.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Horarios de ómnibus urbanos, por parada - STM (ckan.montevideo.gub.uy)](https://ckan.montevideo.gub.uy/dataset/horarios-de-omnibus-urbanos-por-parada-stm) | Horarios teóricos por parada, licencia dag-uy, actualización diaria, última actualización 2025-08-04, recursos ZIP | 2025-08 | 2026-11-25 |
| 2 | [Descripción de campos, uptu_pasada_variante.txt (datos-abiertos.montevideo.gub.uy)](https://datos-abiertos.montevideo.gub.uy/uptu_pasada_variante.txt) | Campos tipo_dia, cod_variante, frecuencia, cod_ubic_parada, ordinal, hora, dia_anterior | Sin fecha | 2026-11-25 |
| 3 | [Transporte colectivo: paradas, puntos de control y recorridos de omnibus (ckan.montevideo.gub.uy)](https://ckan.montevideo.gub.uy/dataset/transporte-colectivo-paradas-puntos-de-control-y-recorridos-de-omnibus) | Shapefiles de paradas y puntos de control, recurso de recorridos retirado en 2013, licencia dag-uy | 2024-05 | 2026-11-25 |
| 4 | [Búsqueda de datasets "paradas" (ckan.montevideo.gub.uy)](https://ckan.montevideo.gub.uy/dataset?q=paradas) | Juegos disponibles (horarios, paradas y recorridos, viajes, proximidad); no hay GTFS ni GeoJSON en los recursos listados | Sin fecha | 2026-11-25 |
| 5 | [Viajes realizados en los ómnibus del STM (ckan.montevideo.gub.uy)](https://ckan.montevideo.gub.uy/dataset/viajes-realizados-en-los-omnibus-del-sistema-de-transporte-metropolitano-stm) | Viajes validados por línea, variante, día y hora; desde octubre de 2020; carga mensual; última actualización 2026-11-12 | 2026-11 | 2026-11-25 |
| 6 | [Datos de participación: transporte público en tiempo real (gub.uy, AGESIC)](https://www.gub.uy/agencia-gobierno-electronico-sociedad-informacion-conocimiento/comunicacion/noticias/datos-participacion-transporte-publico-tiempo-real) | Ubicación de buses transmitida desde 2016 al centro de cómputos; TEA; app Cómo Ir | 2019-03 | 2026-11-25 |
| 7 | [IM advierte por afectación en aplicación para seguirlos en tiempo real (El Observador)](https://www.elobservador.com.uy/nacional/problemas-conectividad-omnibus-im-advierte-afectacion-aplicacion-seguirlos-tiempo-real-n6014687) | Cortes de localización por baja de 2G de Antel; empresas afectadas; solución prevista para fin de 2025 | 2025-08-28 | 2026-11-25 |
| 8 | [OpenTripPlanner 2 - Data Sources (v2.4.0)](https://docs.opentripplanner.org/en/v2.4.0/Data-Sources/) | OTP importa GTFS y NeTEx a su modelo interno y puede recibir GTFS-RT | Doc. v2.4.0 | 2026-11-25 |
| 9 | [OpenTripPlanner - Configuration (v2.4.0)](https://docs.opentripplanner.org/en/v2.4.0/Configuration/) | El archivo GTFS debe terminar en .zip y contener "gtfs" en el nombre | Doc. v2.4.0 | 2026-11-25 |
| 10 | [Google Maps Platform - Transit route (Routes API)](https://developers.google.com/maps/documentation/routes/transit-route) | allowedTravelModes para transporte público, ventana de 7 días atrás y 100 adelante, funcionalidad varía por región, transitFare solo si se determina para todos los tramos | Sin fecha en la página | 2026-11-25 |
| 11 | [Routes API coverage details (Google)](https://developers.google.com/maps/documentation/routes/coverage) | Página de cobertura por país; no se vio la tabla con Uruguay; enlaces a dos ruedas y peajes | 2026-03-31 (según búsqueda) | 2026-11-25 |
| 12 | [Routes API - Usage and billing (Google)](https://developers.google.com/maps/documentation/routes/usage-and-billing) | Compute Routes se factura por solicitud en tiers Essentials, Pro y Enterprise; no menciona TRANSIT ni publica precios | Sin fecha en la página | 2026-11-25 |

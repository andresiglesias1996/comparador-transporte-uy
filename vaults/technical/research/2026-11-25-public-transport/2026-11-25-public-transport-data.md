---
titulo: "Transporte público de Uruguay: datos (calidad, cobertura, licencias y costo de Google)"
tipo: investigacion
area: dominio
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-25-public-transport-synthesis]]"
---

# Transporte público de Uruguay: datos (calidad, cobertura, licencias y costo de Google)

No encontré un feed GTFS verificado de Montevideo ni del área metropolitana. El único feed uruguayo en Mobility Database que abrí es el de Colonia del Sacramento (4 rutas, datos de servicio de 2026, última descarga de agosto de 2026) [1]. La Intendencia de Montevideo publicó datos de paradas y líneas en formato shapefile en 2012, y en 2013 dijo que el GTFS estaba planeado; no encontré confirmación de que se haya publicado [4]. Para Google, la Directions API (Legacy) cobra USD 5,00 por cada 1.000 solicitudes después de 10.000 gratis, pero no verifiqué qué SKU corresponde a búsquedas en modo transit [2][3].

## Hallazgos

- **GTFS de Montevideo: no verificado.** En 2013 la Intendencia dijo que publicar en GTFS "está agendado", pero sin fecha [4]. Los datos abiertos de 2012 eran shapefiles de paradas (`v_uptu_paradas`) y líneas (`v_uptu_lsv`), no GTFS [4]. No encontré ninguna publicación posterior en GTFS.
- **Feed uruguayo en Mobility Database: solo Colonia del Sacramento.** El feed mdb-3464 es "Colonia del Sacramento - Bus", con 4 rutas de tipo bus, servicio del 1/1/2026 al 31/12/2026, zona America/Montevideo y última descarga del 17/8/2026 [1]. La página no informa cantidad de paradas ni licencia [1].
- **Colonia: origen y licencia.** Es un feed no oficial del operador Sol Antigua (líneas 3, 4, 5 y 8). Combina horarios oficiales con la posición en tiempo real del AVL del operador. Los datos GTFS están bajo CC BY 4.0 y el código bajo MIT, con atribución a `colonia-gtfs` [5]. No se indica fecha ni número de versión del release [5].
- **Cobertura de la red de Montevideo (no verificada).** Un resumen de búsqueda menciona unas 149 líneas y unas 5.000 paradas (dato de 2015), y una presentación de 2019 habla de unas 150 líneas y 5.000 paradas. No abrí esas fuentes; quedan sin verificar. Tampoco encontré un conteo de paradas o líneas en las páginas que sí abrí.
- **Datasets de transporte del portal de la Intendencia (inventario 2023).** El inventario menciona, entre otros, `lineas-de-omnibus-origen-y-destino` y `viajes-realizados-en-los-omnibus-del-sistema-de-transporte-metropolitano-stm` [6]. Las páginas de esos datasets devolvieron 404, así que no sé su formato, frecuencia de actualización ni licencia.
- **Horarios de la Intendencia (catálogo).** Un resumen de búsqueda describe datasets de horarios teóricos por parada y por punto de control en el portal de datos abiertos. No pude abrirlos; quedan sin verificar.
- **Frecuencia de actualización (2013, dato antiguo).** La Intendencia indicó que los datos se descargaban en línea, a diario en el peor caso. Las frecuencias cambian más que paradas y líneas, y no hay registro de cambios, solo la base completa [4].
- **Licencia de los datos de la Intendencia (2013).** Según la Intendencia, los datos eran de dominio público por resolución municipal [4]. No encontré esa resolución ni una licencia vigente.
- **Tiempo real de ómnibus.** Desde 2016 la Intendencia recibe la ubicación de los ómnibus en tiempo real, que alimenta la app Cómo Ir [7]. La nota es de marzo de 2019 y no dice formato ni licencia. En agosto de 2025, varias unidades de Coetc, Ucot, Copsa y Casanova (Montevideo y Canelones) dejaron de transmitir su ubicación por la baja de la red 2G de Antel; la nota no dice cuántos buses ni qué líneas [8].
- **Intento de importar STM a OpenStreetMap (2022).** En la lista talk-uy se discutió importar líneas y paradas de Montevideo. Los horarios salían de Comoir (según un participante, bastante actualizados, aunque faltaban cambios de paradas), y las paradas, de un archivo de la Intendencia con nombres dudosos. No hay totales de líneas ni paradas [9].
- **Costo de Google Directions API (Legacy), en USD.** Directions (Essentials): 10.000 solicitudes gratis; USD 5,00 por 1.000 hasta 100.000 solicitudes, USD 4,00 entre 100.001 y 500.000, y USD 3,00 entre 500.001 y 1.000.000 [2][3]. Directions Advanced (Pro): 5.000 gratis; USD 10,00 por 1.000 hasta 100.000 [2][3].
  - Cálculo propio, válido solo si las consultas transit caen en Essentials: 50.000 consultas al mes costarían unos USD 200 (40.000 cobradas × USD 5 por 1.000). No es un precio publicado.
- **Directions API (Legacy) ya no se puede habilitar en proyectos nuevos.** La página de Google lo indica con fecha de octubre de 2026 [10]. Por eso la comparación real sería con Routes API, cuyos precios no pude verificar (ver Limitaciones).

## Contradicciones o dudas

- Sobre el tiempo real de la Intendencia, la nota de 2019 dice que la transmisión existe desde 2016, y la de 2025 reporta fallas por la baja del 2G. Son dos momentos distintos; no hay dato de cobertura actual.
- El GTFS de Montevideo: en 2013 se lo daba como planeado y hoy no aparece. No puedo afirmar que no exista, solo que no lo verifiqué.
- Según las búsquedas, Montevideo no tiene feed en Mobility Database. Pero la página de búsqueda por país de Mobility Database no mostró la lista, así que puede haber feeds regionales que no aparecieron.

## Limitaciones

- **Transitland devolvió 403** al abrir su registro de feeds, así que no pude revisar si hay operadores uruguayos. La página de desarrolladores de la STM también devolvió 403 [no usada como fuente].
- **Mobility Database, búsqueda por país (UY):** la página no mostró la lista de feeds. Solo confirmé Colonia.
- **Portal de datos de la Intendencia:** los datasets de líneas y viajes devolvieron 404. No pude confirmar formato, periodicidad ni licencia de ningún dataset de transporte vigente.
- **Precios de Routes API para transit:** la página de SKU no trae precios ni menciona transit. No verifiqué si transit tiene SKU propio.
- **SKU que aplica a transit en Directions:** ninguna página abierta lo dice. El cálculo de costo solo vale si esas consultas caen en Essentials.
- **Crédito mensual de Google:** no aparece en las páginas que abrí; solo hay cuotas gratuitas por SKU.
- **Fecha de vigencia de precios de Google:** las páginas no muestran fecha. Se consultaron el 25/11/2026.
- **Cobertura interior:** no encontré feeds GTFS de otros departamentos más allá de Colonia, ni de Canelones o San José. No verifiqué la cobertura del área metropolitana.
- **Fuentes no abiertas:** los resultados sobre el área metropolitana (un estudio de la Universidad de la República y un informe técnico de 2026 del Ministerio de Transporte) no se abrieron, así que no se usan.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Colonia del Sacramento - Bus, feed mdb-3464 (Mobility Database)](https://mobilitydatabase.org/feeds/gtfs/mdb-3464) | 4 rutas, servicio 2026, última descarga 2026-08-17, zona America/Montevideo | 2026-08 | 2026-11-25 |
| 2 | [Google Maps Platform, lista de precios](https://developers.google.com/maps/billing-and-pricing/pricing) | Directions (Essentials): 10.000 gratis, USD 5 por 1.000; Directions Advanced: 5.000 gratis, USD 10 por 1.000 | Sin fecha en la página | 2026-11-25 |
| 3 | [Google Maps Platform, precios legacy por SKU](https://developers.google.com/maps/billing-and-pricing/legacy-sku-pricing) | Tramos de precio de Directions (USD por 1.000) y de Directions Advanced | Sin fecha en la página | 2026-11-25 |
| 4 | [[talk-uy] Datos abiertos de Transporte Público (OpenStreetMap, enero 2013)](https://lists.openstreetmap.org/pipermail/talk-uy/2013-January/000066.html) | Shapefiles de paradas y líneas, GTFS planeado sin fecha, descarga diaria, dominio público por resolución | 2012-10 a 2013-01 | 2026-11-25 |
| 5 | [colonia-gtfs (GitHub, feed no oficial de Colonia)](https://github.com/manufarfaro/colonia-gtfs) | Operador Sol Antigua, líneas 3, 4, 5 y 8; licencia CC BY 4.0 (datos) y MIT (código) | Sin fecha en la página | 2026-11-25 |
| 6 | [Inventario de datos a publicar, Intendencia de Montevideo (PDF, 2023)](https://ckan-data.montevideo.gub.uy/dataset/6769061a-155b-460e-80f7-eb48b61857d2/resource/45f1ef92-7824-4aae-b380-28eaf4406f1b/download/inventariodatos2023.pdf) | Lista de datasets de transporte (líneas de ómnibus origen y destino, viajes realizados del STM) | 2023 | 2026-11-25 |
| 7 | [Datos de participación en transporte público en tiempo real (gub.uy, Agesic)](https://www.gub.uy/agencia-gobierno-electronico-sociedad-informacion-conocimiento/comunicacion/noticias/datos-participacion-transporte-publico-tiempo-real) | Transmisión de ubicación de ómnibus desde 2016, app Cómo Ir | 2019-03 | 2026-11-25 |
| 8 | [Problemas de conectividad en ómnibus: IM advierte por afectación en aplicación (El Observador)](https://www.elobservador.com.uy/nacional/problemas-conectividad-omnibus-im-advierte-afectacion-aplicacion-seguirlos-tiempo-real-n6014687) | Unidades de Coetc, Ucot, Copsa y Casanova sin transmitir; baja de la red 2G de Antel | 2025-08-28 | 2026-11-25 |
| 9 | [[talk-uy] Importación del STM (OpenStreetMap, octubre 2022)](https://lists.openstreetmap.org/pipermail/talk-uy/2022-October/000235.html) | Horarios de Comoir, paradas de la Intendencia, sin totales | 2022-10-30 | 2026-11-25 |
| 10 | [Directions API (Legacy): usage y facturación (Google)](https://developers.google.com/maps/documentation/directions/usage-and-billing) | Directions Legacy no se puede habilitar en proyectos nuevos desde octubre de 2026 | 2026-10 | 2026-11-25 |

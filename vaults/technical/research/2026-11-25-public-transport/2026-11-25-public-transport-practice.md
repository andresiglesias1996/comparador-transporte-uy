---
titulo: "Cómo apps y webs calculan viajes en ómnibus en Uruguay: práctica (proyectos, datos y problemas)"
tipo: investigacion
area: proyecto
tags: [technical, investigacion]
actualizado: 2026-11-27
responsable: agente investigador
relacionados:
  - "[[2026-11-25-public-transport-synthesis]]"
---

# Cómo apps y webs calculan viajes en ómnibus en Uruguay: práctica

No encontramos documentación pública de cómo "Cómo ir" (Intendencia de Montevideo), Moovit ni Google Maps calculan un viaje en ómnibus (trasbordos, tiempos de espera, tarifa). Lo que sí verificamos: "Cómo ir" usa datos de ubicación en tiempo real de los ómnibus para calcular tiempos estimados de arribo a las paradas [1][2], y la ficha actual de la app muestra horarios y minutos de espera en tiempo real [3]. La base abierta de la Intendencia tiene horarios teóricos por parada en CSV/TXT, no GTFS [4]. Hay un servidor MCP de terceros (MIT) que planifica viajes, pero su método no está documentado [5].

## Hallazgos

- **"Cómo ir" calcula el tiempo de arribo con posiciones en vivo.** Según la nota de 2017, el usuario ve "cuánto demorarán" los ómnibus en llegar a una parada, el "tiempo estimado de arribo" y la posición de las líneas en el mapa. Antes solo se mostraba el tiempo teórico; ahora se compara el horario planificado con el recorrido real. [1]
- **Los datos de ubicación se transmiten desde 2016.** Según la Intendencia (nota de Miguel Barone, difundida por Agesic), desde 2016 se transmiten al centro de cómputos los datos de ubicación de los ómnibus; con ellos la app muestra los buses en un mapa y calcula el TEA. La nota no menciona GTFS, endpoints ni licencia. [2]
- **Concurso de algoritmo de TEA (2018).** En octubre de 2018 hubo un concurso abierto para diseñar un algoritmo de tiempo estimado de arribo con esos datos; participaron más de 20 equipos independientes y el premio fue de USD 5.000 (dato de la nota, no verificado contra las bases del concurso). [2]
- **Versión actual de "Cómo ir" en la App Store.** La ficha dice que desde la app se consultan horarios de ómnibus y "los minutos de espera en tiempo real", y que también da acceso a "reclamos STM". La última versión listada es la 2.1.0, del 13/06/2023. [3]
- **Datos abiertos de la Intendencia: horarios teóricos, no GTFS.** En el catálogo espejo de AmeriGEOSS hay 5 conjuntos con la etiqueta STM, entre ellos "Horarios de ómnibus urbanos, por parada - STM" (horarios teóricos estimados, formatos TXT y CSV ZIP), "Horarios de ómnibus urbanos, por puntos de control - STM" y "Viajes realizados en los ómnibus del STM" (por empresa, línea, variante, día y hora). Ninguno figura en formato GTFS en el listado. La licencia indicada es ODC-UY. [4]
- **Datos oficiales en GitHub: servicios de API, sin detalle de transporte.** El repositorio `dti-montevideo/servicios-abiertos` (CC0-1.0, 38 estrellas) describe servicios "Restful HTTP" de Ubicaciones y de Transporte (archivos `transporte.md` y `ubicaciones.md`). La página no enumera paradas, líneas, horarios ni tiempo real; hay que leer esos archivos para saberlo. Para pedir un servicio nuevo, la página indica pull request o contacto con la Intendencia. [6]
- **Proyecto open source que usa la API de la IM y la de IBus (Movistar/CUTCSA).** `light-stm-rn` (React Native) toma la base de paradas de un `stm.sqlite3` que sale de la APK de una app de terceros. Consume los endpoints de IBus (`getBusStops2`, `getBusLocation`, `getBusPath`, `getStopPrediction`) y la API de la Intendencia para `nextETA`. El README no describe cómo actualizar la base (habría que repetir el paso de la APK a mano) ni menciona trasbordos. Su README es mayormente plantilla. [7]
- **Servidor MCP con planificación de viajes.** `chaba11/mcp-stm-montevideo` (licencia MIT, 93 commits en main) expone herramientas de paradas, próximos buses (`proximos_buses`), ubicación de bus (`ubicacion_bus`) y planificación (`como_llegar`). Dice estar "powered by CKAN open data", pero el README no lista datasets ni explica el algoritmo, los trasbordos o el tiempo de espera. No indica versión ni fecha del último commit. [8]
- **Importación de STM a OpenStreetMap (2022).** Un colaborador de talk-uy (VicSanRoPe, 2022-11-07) importó paradas, con horarios en `opening_hours` por franja, y trabajó en nombres y duplicados de `highway=bus_stop`. No menciona recorridos (shapes) ni trasbordos. Su archivo está en GitHub (STM_Import). [9]
- **Problema de datos: frecuencias cambian, paradas casi no.** En 2013 la Intendencia respondió en talk-uy que los datos de paradas y líneas se actualizan en línea, a lo sumo a diario; paradas y líneas son "bastante estables" y lo que más cambia son las frecuencias. Publica la base completa, sin registro de cambios. Un cálculo con horarios viejos fallaría más en frecuencia que en trazado. (Dato de 2013; no verificamos si sigue vigente.) [9]
- **Problema de datos: GTFS pedido desde 2013, sin fecha.** En 2013 se pidió publicar en GTFS por interoperabilidad; la Intendencia respondió que estaba "agendado" pero con "otras prioridades para el STM", sin novedades esperadas en el primer semestre de 2013. No encontramos que se haya publicado después un GTFS oficial de Montevideo. [9]

## Contradicciones o dudas

- **Tiempo real: ¿desde 2016 o desde 2017?** La nota de 2019 dice que los datos de ubicación se transmiten desde 2016 [2]. La nota de 2017 presenta el relanzamiento de "Cómo ir" con tiempo real, pero no dice en qué año empezaron esos datos [1]. No sabemos si el tiempo real llegó a la app en 2016 o en 2017.
- **"Tiempo real" en la app oficial vs. en proyectos de terceros.** "Cómo ir" dice mostrar minutos de espera en tiempo real [3]. El README de `light-stm-rn` dice que las posiciones de bus se muestran "if available" y sugiere que no siempre reflejan la posición real [7]. No pudimos medir la precisión.
- **Horarios: teóricos o reales.** El catálogo describe los horarios por parada como "teóricos estimados" [4]; la app dice comparar el horario planificado con el real [1]. Queda sin verificar cuál es el horario de referencia que usa cada app para el cálculo.

## Limitaciones

- **Método de cálculo de Cómo ir, Moovit y Google Maps.** No encontramos documentación pública de cómo calculan trasbordos, espera ni tarifa. Moovit no se abrió: la búsqueda solo devolvió páginas de listado de líneas (con cifras como 325 líneas y 4.795 paradas) que no verificamos. Google Maps no fue buscado en este ángulo.
- **OpenTripPlanner con datos de Montevideo.** No encontramos un despliegue de OTP para Montevideo ni experiencias de desarrolladores uruguayos con GTFS de la ciudad. La búsqueda devolvió solo documentación general de OTP, que cae en el ángulo A y no se usa aquí. No hay GTFS verificado de STM Montevideo.
- **Feed GTFS de Montevideo.** No encontramos el archivo GTFS en el catálogo de MobilityData ni en el portal de la IM. El único GTFS de Uruguay que apareció es de Colonia del Sacramento (otra ciudad, no se usa).
- **Servidor MCP (chaba11).** Abrimos el README por un espejo (github.qingwei-s.workers.dev), no por github.com. No verificamos su código ni su funcionamiento.
- **Concurso de TEA (2018).** El premio y los equipos vienen de la nota de 2019; no abrimos las bases del concurso.
- **Datos de 2013 y 2022.** Las respuestas sobre actualización son de 2013 y no verificamos si la Intendencia cambió el proceso.
- **Calidad y actualidad de los CSV de horarios.** No abrimos los conjuntos del catálogo (solo el listado de AmeriGEOSS), así que no sabemos su fecha de actualización ni su estructura.
- **Trasbordos.** No encontramos ninguna fuente que describa cómo se cuentan o penalizan los trasbordos en Montevideo.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [El Observador: Cómo ir se actualiza y permite ver el recorrido de los ómnibus en tiempo real](https://www.elobservador.com.uy/nota/-como-ir-se-actualiza-y-permite-ver-el-recorrido-de-los-omnibus-en-tiempo-real-20175269570) | TEA, posiciones en vivo, comparación horario planificado vs. real | 2017-05-26 | 2026-11-25 |
| 2 | [gub.uy: Datos de participación en transporte público en tiempo real (Agesic)](https://www.gub.uy/agencia-gobierno-electronico-sociedad-informacion-conocimiento/comunicacion/noticias/datos-participacion-transporte-publico-tiempo-real) | Datos de ubicación desde 2016; algoritmo TEA; concurso 2018 (USD 5.000) | 2019-03-01 | 2026-11-25 |
| 3 | [App Store: Intendencia de Montevideo (Cómo ir)](https://apps.apple.com/uy/app/intendencia-de-montevideo/id1130550991) | Horarios y minutos de espera en tiempo real; versión 2.1.0 | 2023-06-13 | 2026-11-25 |
| 4 | [AmeriGEOSS: datasets con etiqueta STM](https://data.amerigeoss.org/dataset/?tags=STM) | 5 conjuntos STM; horarios por parada teóricos (TXT, CSV ZIP); ninguno en GTFS; licencia ODC-UY | Sin fecha en el listado | 2026-11-25 |
| 5 | [GitHub (espejo): chaba11/mcp-stm-montevideo](https://github.qingwei-s.workers.dev/chaba11/mcp-stm-montevideo) | Servidor MCP: paradas, próximos buses, ubicación, planificación (`como_llegar`); CKAN; MIT | Sin fecha en la página | 2026-11-25 |
| 6 | [GitHub: dti-montevideo/servicios-abiertos](https://github.com/dti-montevideo/servicios-abiertos) | Servicios Restful de Transporte y Ubicaciones; CC0-1.0; canal para pedir servicios | Sin fecha en la página | 2026-11-25 |
| 7 | [GitHub: leopiney/light-stm-rn](https://www.github.com/leopiney/light-stm-rn) | Base stm.sqlite3 desde APK de terceros; endpoints IBus y API IM (nextETA); sin proceso de actualización | Sin fecha en la página | 2026-11-25 |
| 8 | [Talk-uy: Importación del STM (2022-11-07)](https://lists.openstreetmap.org/pipermail/talk-uy/2022-November/000236.html) | Import de paradas y horarios en OSM; duplicados de bus_stop; no trata shapes ni trasbordos | 2022-11-07 | 2026-11-25 |
| 9 | [Talk-uy: Datos de transporte público de la IMM (2013)](https://lists.openstreetmap.org/pipermail/talk-uy/2013-February/000068.html) | Datos de paradas y líneas al día; frecuencias cambian más; GTFS pedido y "agendado" | 2013-01 a 2013-02 | 2026-11-25 |

Nota: la fila 5 es un espejo de GitHub (github.qingwei-s.workers.dev) del repositorio chaba11/mcp-stm-montevideo; el repositorio original no se abrió directamente. Las filas 1 a 9 son páginas que se abrieron.

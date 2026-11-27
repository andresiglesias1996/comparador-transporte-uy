---
titulo: "Transporte público (datos para calcular viajes en ómnibus): síntesis"
tipo: investigacion
area: proyecto
tags: [tecnica, investigacion]
actualizado: 2026-11-25
responsable: Andrés
relacionados:
  - "[[2026-11-25-transporte-publico-oficial]]"
  - "[[2026-11-25-transporte-publico-datos]]"
  - "[[2026-11-25-transporte-publico-practica]]"
  - "[[arquitectura]]"
  - "[[pendientes-tecnica]]"
---

# Transporte público: síntesis

**Calcular viajes en ómnibus es la parte más difícil de la web.** Montevideo no publica un GTFS (el formato estándar que usan
los planificadores como OpenTripPlanner); solo publica **horarios teóricos por parada** en CSV, paradas y recorridos por separado.
No hay API pública documentada de tiempo real, y no se pudo confirmar que Google tenga cobertura de ómnibus en Uruguay.

Notas de los investigadores: [[2026-11-25-transporte-publico-oficial]] · [[2026-11-25-transporte-publico-datos]] · [[2026-11-25-transporte-publico-practica]]

## Qué datos hay

| Dato | Formato | Actualización | Fuente |
| --- | --- | --- | --- |
| Horarios teóricos por parada (STM) | CSV en ZIP; tipo de día, variante, parada, hora de paso; sin coordenadas | Diaria (última vista: ago. 2025) | [1] [2] |
| Paradas, puntos de control y recorridos | Shapefile | Paradas 2024; recorridos de 2014 | [3] |
| Viajes realizados en el STM | Datos abiertos | Mensual (última: nov. 2026) | [4] |
| GTFS oficial de Montevideo | **No existe** (anunciado en 2013 sin fecha) | — | [5] [6] |
| GTFS en Uruguay | Solo Colonia del Sacramento (no oficial, 4 rutas, CC BY 4.0) | Ago. 2026 | [7] |
| Tiempo real | Lo usa la app Cómo Ir; sin API pública documentada | — | [8] [9] |

## Opciones para la web

| Opción | Ventaja | Problema |
| --- | --- | --- |
| A. Armar un GTFS propio con los CSV y shapefiles de la Intendencia + OpenTripPlanner | Control total, gratis | Trabajo de datos importante; mantenerlo actualizado; necesita servidor |
| B. Google Routes con modo transporte público | Simple de integrar | Cobertura de Uruguay sin confirmar; costo por consulta |
| C. Estimación simple: distancia × velocidad comercial promedio (~16 km/h) + espera | Muy fácil, sin servidor | No sabe si hay línea directa ni trasbordos |

## Contradicciones

- Ninguna fuerte. Los datasets de la Intendencia aparecen con URLs distintas y algunas dan 404, así que su estado exacto es incierto.

## Lo que falta

- Probar si Google Routes devuelve rutas de ómnibus para direcciones de Montevideo (una consulta de prueba lo resuelve).
- Precio de Routes API para transporte público.
- Datos de ómnibus de departamentos del interior (salvo Colonia).

## Propuestas para la base (aplicadas el 2026-11-25)

1. **Versión 1 con la opción C**: estimar el tiempo en ómnibus con la velocidad comercial (dato en la síntesis de ómnibus de la vault negocio) y avisar que es una estimación.
2. Hacer la prueba de Google Routes y, si cubre Uruguay, evaluar la opción B para la versión 2.
3. Dejar la opción A como proyecto aparte (generar un GTFS de Montevideo sería útil para otros).
4. Registrar la decisión en un ADR de transporte público.

## Fuentes

| # | Fuente | Qué respalda |
| --- | --- | --- |
| 1 | [Intendencia de Montevideo: horarios de ómnibus por parada](https://ckan.montevideo.gub.uy/dataset/horarios-de-omnibus-urbanos-por-parada-stm) | Horarios teóricos |
| 2 | [Intendencia de Montevideo: descripción de campos](https://datos-abiertos.montevideo.gub.uy/uptu_pasada_variante.txt) | Campos del CSV |
| 3 | [Intendencia de Montevideo: paradas y recorridos](https://ckan.montevideo.gub.uy/dataset/transporte-colectivo-paradas-puntos-de-control-y-recorridos-de-omnibus) | Paradas y recorridos |
| 4 | [Intendencia de Montevideo: viajes en el STM](https://ckan.montevideo.gub.uy/dataset/viajes-realizados-en-los-omnibus-del-sistema-de-transporte-metropolitano-stm) | Viajes validados |
| 5 | [Lista talk-uy de OSM (2013)](https://lists.openstreetmap.org/pipermail/talk-uy/2013-January/000066.html) | GTFS anunciado sin fecha |
| 6 | [Lista talk-uy de OSM (2022)](https://lists.openstreetmap.org/pipermail/talk-uy/2022-October/000235.html) | Estado de los datos del STM |
| 7 | [Mobility Database: Colonia del Sacramento](https://mobilitydatabase.org/feeds/gtfs/mdb-3464) | Único GTFS uruguayo encontrado |
| 8 | [El Observador: Cómo Ir en tiempo real](https://www.elobservador.com.uy/nacional/problemas-conectividad-omnibus-im-advierte-afectacion-aplicacion-seguirlos-tiempo-real-n6014687) | Tiempo real y cortes en 2025 |
| 9 | [Agesic: datos de transporte en tiempo real](https://www.gub.uy/agencia-gobierno-electronico-sociedad-informacion-conocimiento/comunicacion/noticias/datos-participacion-transporte-publico-tiempo-real) | Tiempo real de la Intendencia |
| 10 | [Google Routes: rutas en transporte público](https://developers.google.com/maps/documentation/routes/transit-route) | Modo transit de Google |
| 11 | [OpenTripPlanner: fuentes de datos](https://docs.opentripplanner.org/en/v2.4.0/Data-Sources/) | OTP necesita GTFS |

El resto de las fuentes está en cada nota de investigador. Un enlace de la nota de práctica apunta a un espejo no oficial de GitHub;
conviene reemplazarlo por el repositorio original.

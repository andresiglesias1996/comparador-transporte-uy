---
titulo: "ADR 0005: Ruteo con OpenRouteService e ingreso por mapa"
tipo: decision
area: proyecto
tags: [technical, decision]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[architecture]]"
  - "[[2026-11-25-routing-bike-lanes-synthesis]]"
  - "[[0003-proposed-web-architecture]]"
  - "[[2026-11-25-osm-routing-test]]"
---

# ADR 0005: Ruteo con OpenRouteService e ingreso por mapa

**Estado:** aceptada · **Fecha:** 2026-11-25

## Contexto

La web necesita distancia y tiempo por medio, incluida la bici eléctrica, y el % de cada recorrido en bici que va por ciclovía.
Además, la persona tiene que poder indicar sus recorridos ([[2026-11-25-routing-bike-lanes-synthesis]]).

## Decisión

1. **Ruteo:** OpenRouteService como servicio principal (perfiles de auto, bici, bici eléctrica y a pie; ~2.000 rutas por día gratis),
   usando el host nuevo `api.heigit.org` y detrás de la interfaz propia. **Mapbox** (100.000 consultas por mes gratis) como alternativa si se supera la cuota.
2. **Caché:** cada ruta calculada se guarda; los medios que comparten ruta (autos; bicis) no la recalculan.
3. **Ingreso de recorridos:** marcar origen y destino en el mapa como opción principal. La búsqueda por dirección prueba primero SuDir
   (servicio oficial) y después Nominatim (1 consulta por segundo, caché obligatoria). OpenStreetMap casi no tiene direcciones uruguayas.
4. **Ciclovías:** capa propia con los datos abiertos de la Intendencia de Montevideo, completada con OpenStreetMap; el % se calcula cruzando la ruta con la capa.

## Alternativas descartadas

- **OSRM público:** es solo demostración; habría que instalar un servidor propio.
- **Google Routes:** 10.000 consultas gratis por mes y después pago; sin ventaja clara para auto y bici.

## Consecuencias

- Hay que vigilar la cuota diaria y medir cuántas rutas usa cada persona.
- Los datos de ciclovías de Montevideo son de abril de 2024: conviene revisar si hay versiones nuevas.
- Falta verificar los límites y la precisión de SuDir antes de usarlo.
- **Prueba del 2026-11-25** ([[2026-11-25-osm-routing-test]]): las rutas de OpenStreetMap en Montevideo son coherentes y 3 de 5
  direcciones con número se encontraron. Los tiempos en auto no consideran tránsito: hay que sumar un factor de hora pico o avisarlo.
  Si la comparación con Google muestra diferencias grandes, se revisa esta decisión.

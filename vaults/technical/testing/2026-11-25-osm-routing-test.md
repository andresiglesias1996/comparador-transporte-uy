---
titulo: "Prueba: rutas y direcciones de OpenStreetMap en Montevideo"
tipo: testing
area: proyecto
tags: [technical, testing]
actualizado: 2026-11-27
responsable: Andrés
relacionados:
  - "[[0005-openrouteservice-routing]]"
  - "[[2026-11-25-routing-bike-lanes-synthesis]]"
  - "[[architecture]]"
---

# Prueba: rutas y direcciones de OpenStreetMap en Montevideo

**Los mapas de OpenStreetMap sirven para calcular rutas en Montevideo:** en 6 recorridos de prueba, las rutas en auto, bici y a pie
dieron distancias razonables (entre 1,1 y 1,3 veces la línea recta, salvo el Cerro, que rodea la bahía). Además, **3 de 5 direcciones con
número se encontraron con número exacto**, mucho mejor de lo que suponía la investigación.

## Cómo se hizo

- Servidor público de FOSSGIS (`routing.openstreetmap.de`), que usa OSRM sobre OpenStreetMap: los **mismos mapas** que usa OpenRouteService.
- Perfiles: auto, bici y a pie. Coordenadas aproximadas de lugares públicos.
- Direcciones: Nominatim, con 1,5 s entre consultas.
- Fecha: 2026-11-25. No se comparó contra Google (hacen falta claves).

## Rutas

| Recorrido | Línea recta | Auto | Bici | A pie |
| --- | --- | --- | --- | --- |
| Pocitos → Plaza Independencia | 4,6 km | 5,3 km · 9 min | 5,0 km · 23 min | 5,4 km · 73 min |
| Malvín → Plaza Matriz | 9,3 km | 10,3 km · 17 min | 10,1 km · 42 min | 10,2 km · 137 min |
| Tres Cruces → Facultad de Ingeniería | 2,6 km | 3,0 km · 6 min | 3,0 km · 14 min | 2,9 km · 39 min |
| Carrasco → Tres Cruces | 10,1 km | 11,6 km · 16 min | 10,8 km · 44 min | 12,3 km · 164 min |
| Cerro → Plaza Independencia | 5,7 km | 11,2 km · 16 min | 12,5 km · 51 min | 12,4 km · 166 min |
| Pocitos → Facultad de Ingeniería | 1,5 km | 2,1 km · 4 min | 2,0 km · 9 min | 1,8 km · 24 min |

## Direcciones

| Dirección buscada | Resultado |
| --- | --- |
| Av. 18 de Julio 1360 | Encontrada con número |
| Bulevar Artigas 1000 | Encontrada con número |
| Av. Brasil 2700 | Encontrada con número |
| Av. Italia 2500 | Solo la calle, sin número |
| Calle Canelones 1200 | Sin resultado (quizás por escribir "Calle") |

## Conclusiones

1. **Distancias:** coherentes. El Cerro da el doble de la línea recta porque hay que rodear la bahía: es correcto.
2. **Bici y a pie:** velocidades realistas (~13 km/h en bici, ~4,5 km/h a pie).
3. **Tiempos en auto: optimistas.** OSRM no considera el tránsito (Carrasco → Tres Cruces en 16 min). Es la principal ventaja de Google.
   Para la versión 1 conviene sumar un factor de tránsito en hora pico (TODO: definir) o avisar que es sin tránsito.
4. **Direcciones:** OpenStreetMap tiene más números de puerta en Montevideo de lo que indicaba la wiki (la "importación al 0%" se refería
   a un proyecto de importación masiva, no a las direcciones cargadas a mano). Igual falla con algunas: mantener el mapa como opción principal.

## Qué queda por probar

- La misma tabla con Google Routes (tiempos con tránsito) y con OpenRouteService (perfil de bici eléctrica), cuando haya claves.
- Más direcciones, y fuera de Montevideo.

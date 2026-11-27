---
titulo: Medios de transporte
tipo: concepto
area: dominio
tags: [negocio, concepto]
actualizado: 2026-11-25
responsable: Andrés
relacionados:
  - "[[factores]]"
  - "[[reglas-calculo]]"
  - "[[valores-actuales]]"
  - "[[pendientes-negocio]]"
---

# Medios de transporte

Los 8 medios que compara la web, qué costos tiene cada uno y qué lo hace viable o no.
Ningún valor está cargado: los números van en [[valores-actuales]] después de investigarlos.

## Resumen

| Medio | Compra | Costo de uso | Limita la viabilidad |
| --- | --- | --- | --- |
| Auto eléctrico | Alta (USD) | Electricidad UTE o carga pública, seguro, patente, mantenimiento bajo | Dónde cargar, autonomía, viajes largos |
| Auto a nafta usado | Media | Nafta, seguro, patente, mantenimiento alto | Estado del auto, consumo |
| Auto a nafta nuevo | Alta | Nafta, seguro, patente, mantenimiento medio | Presupuesto |
| Ómnibus | Ninguna | Boleto por viaje (STM u otro sistema) | Recorrido de líneas, frecuencia, tiempo de viaje |
| Bicicleta | Baja | Mantenimiento mínimo | Distancia, pendientes, clima, ciclovías, seguridad, dónde guardarla |
| Bicicleta eléctrica | Media-baja | Electricidad mínima, batería | Distancia (mayor que bici), ciclovías, robo |
| Monopatín eléctrico | Baja | Electricidad mínima | Distancia corta, estado de calles, normativa de circulación |
| Moto | Media | Nafta o electricidad, seguro, patente | Seguridad, clima |

## Por medio

### Auto eléctrico
- Costos: precio (con IMESI), cargador domiciliario, electricidad según plan de UTE, carga pública, seguro, patente, mantenimiento.
- Viable si: tiene dónde cargar (casa o trabajo) o carga pública cerca, y la autonomía cubre sus recorridos.

### Auto a nafta (usado y nuevo)
- Costos: precio, nafta según consumo, seguro, patente, mantenimiento (mayor en usados), estacionamiento.
- Diferencia usado/nuevo: inversión menor contra más mantenimiento y consumo.

### Ómnibus
- Costos: boleto por viaje (STM 1 hora con tarjeta: UYU 52); descuentos para estudiantes y jubilados (ver R-13 en [[reglas-calculo]]).
- Tiempo: velocidad comercial promedio de 16 km/h en Montevideo; en la versión 1 se estima (R-12).
- Viable si: hay líneas que unan origen y destino con un tiempo y frecuencia razonables.

### Bicicleta y bicicleta eléctrica
- Costos: compra, mantenimiento, equipamiento (casco, candado, luces); la eléctrica suma batería y carga.
- Viable si: la distancia es razonable, hay ciclovías o calles seguras, y hay dónde guardarla en origen y destino.

### Monopatín eléctrico
- Costos: compra, carga, mantenimiento, **seguro de responsabilidad civil obligatorio**, casco.
- Reglas (marco común de las intendencias, 2026): máximo 25 km/h y 1.000 W, solo por calzada (prohibido en veredas), casco,
  edad mínima de 14 a 16 años según el departamento (16 en Montevideo, con chaleco reflectivo). No se empadrona.
- Viable si: recorridos cortos, calles en buen estado y que la persona cumpla la edad mínima.

### Moto
- Costos: compra, combustible o electricidad, seguro, patente, equipamiento.
- Requisitos: casco, licencia y seguro obligatorios.
- **Advertencia de seguridad:** las motos fueron el 50% de los fallecidos en el tránsito en 2025 (UNASEV). La web lo muestra siempre junto al resultado.
- Subsidio: el programa Subite reintegra el 10% de una moto eléctrica (tope USD 250).
- Viable si: la persona acepta el riesgo y la exposición al clima.

Fuentes de esta sección: síntesis de [[2026-11-25-dos-ruedas-sintesis]], [[2026-11-25-omnibus-sintesis]] y [[2026-11-25-vehiculos-sintesis]].

## Preguntas abiertas

- TODO: distancia máxima razonable por medio (bici, bici eléctrica, monopatín). Ver [[pendientes-negocio]].
- TODO: ¿cómo valorar el tiempo de viaje y la seguridad en la comparación?

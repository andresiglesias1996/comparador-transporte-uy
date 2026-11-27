---
titulo: Reglas de cálculo
tipo: regla
area: dominio
tags: [negocio, regla]
actualizado: 2026-11-25
responsable: Andrés
relacionados:
  - "[[factores]]"
  - "[[perfiles-usuario]]"
  - "[[valores-actuales]]"
  - "[[gastos-ocultos]]"
---

# Reglas de cálculo

Fuente de verdad de **cómo se calcula** la comparación. Si el código no coincide con este archivo, este archivo manda.
Cada regla tiene un ID (`R-xx`) que los tests citan.

## R-01 · Costo de energía por km

- Nafta: `costo_km_nafta = (consumo_l_100km / 100) × precio_nafta_litro`
- Eléctrico: `costo_km_ev = (consumo_kwh_100km / 100) × precio_kwh_efectivo`

## R-02 · Precio efectivo del kWh

Mezcla de carga en casa y carga pública:
`precio_kwh_efectivo = %_casa × tarifa_casa + (1 − %_casa) × tarifa_publica`

Si el usuario no tiene dónde cargar en casa, `%_casa = 0`.

Valores por defecto (ver [[valores-actuales]]):
- `tarifa_casa` = tarifa valle del plan **Triple Horario** de UTE, suponiendo carga nocturna (UTE recomienda ese plan para cargar).
  Si la persona indica otro plan, usar su tarifa.
- `tarifa_publica` = carga pública de UTE (lenta o rápida según la persona), más el cargo base por sesión prorrateado.

## R-03 · Costo anual de uso de un auto

`costo_anual = km_año × costo_km + mantenimiento + seguro + patente + otros_fijos`

- `patente = valor_mercado_sin_IVA × alícuota`, con alícuota según tipo y antigüedad: eléctrico 3% (0 km) o 2,25% (usado);
  nafta 5% (0 km) o 4,5% (usado). Ver R-11 para el IMESI de la compra.
- `otros_fijos` incluye los [[gastos-ocultos]] con monto anual: garaje, peajes, estacionamiento.

## R-04 · Costo anual del bondi

`costo_anual_bondi = viajes_mes × 12 × tarifa_viaje`

## R-05 · Inversión inicial del eléctrico

`inversion = precio_ev + cargador_domiciliario − reventa_auto_actual − subsidios`

Si hay financiación, sumar el costo total de intereses (ver R-07).

## R-06 · Costo total en el horizonte (TCO)

Para cada alternativa, sumando año por año durante `N` años:
`TCO = inversion_inicial + Σ costo_anual(año) − valor_residual(año N)`

`valor_residual` es un **supuesto editable por la persona** (por defecto, un % del precio de compra), porque no hay datos
uruguayos verificados de depreciación. La web lo muestra como supuesto, no como dato.

## R-07 · Financiación

TODO: definir sistema (francés / tasa fija) y cómo se suman los intereses.

## R-08 · Punto de equilibrio

Primer año en que `TCO_acumulado_ev ≤ TCO_acumulado_alternativa`.
Si no ocurre dentro del horizonte, informar **"no se alcanza en N años"** (nunca extrapolar sin avisar).

## R-09 · Recomendación

| Resultado | Mensaje |
| --- | --- |
| Equilibrio en ≤ mitad del horizonte | Conviene en costo |
| Equilibrio entre mitad y fin del horizonte | Conviene solo si lo usás todo el horizonte |
| Sin equilibrio | No conviene en costo; mostrar factores no económicos |

Siempre mostrar los supuestos usados y la fecha de los datos.

## R-10 · Comparación de todos los medios

Para cada medio `m` y cada recorrido `r` de la persona (con `veces_semana`):

- `km_año(m) = Σ distancia(r, m) × 2 (ida y vuelta) × veces_semana(r) × 52`
- `costo_anual(m)`: para vehículos propios, R-03 con el `costo_km` del medio; para ómnibus, R-04.
- `tiempo_semanal(m) = Σ duracion(r, m) × 2 × veces_semana(r)`
- `viable(m)`: falso si algún recorrido supera la distancia máxima del medio o falta una condición (dónde cargar, guardar, línea de ómnibus).
  La distancia máxima por medio (bici, bici eléctrica, monopatín) es un **supuesto editable por la persona**: no hay datos uruguayos verificados.

El resultado lista todos los medios con costo, tiempo y viabilidad; los no viables se muestran con el motivo.

## R-11 · IMESI en la compra de un eléctrico

Si la compra es desde el 2027-01-01, sumar IMESI al precio según el valor de importación: 0% hasta USD 19.000,
5% hasta USD 27.000 y 9% por encima (ver [[valores-actuales]]). Si la persona compra antes, no se suma.
La web muestra un aviso cuando la fecha de compra cae en 2027 o después, porque el precio puede subir.

## R-12 · Tiempo de viaje en ómnibus (versión 1)

Mientras no haya datos de horarios en formato estándar (ver la síntesis de transporte público en la vault técnica):
`tiempo_omnibus(r) = distancia(r) / velocidad_comercial + espera`

- `velocidad_comercial` = 16 km/h (Montevideo, [[valores-actuales]]).
- `espera`: supuesto editable (TODO: valor por defecto).
- La web aclara que es una **estimación** y no sabe si hay línea directa o trasbordos.

## R-13 · Descuentos en el boleto

Si la persona es estudiante o jubilada, usar la tarifa de su categoría en R-04 (ver la síntesis de ómnibus).

## Reglas de validación de entradas

- `km_año` > 0 y menor a un tope razonable (TODO: definir tope).
- `%_casa` entre 0 y 1.
- Todo precio > 0.
- Si falta un dato obligatorio, no calcular: pedirlo.

## Preguntas abiertas

- TODO: ¿se ajustan los costos futuros por inflación o se trabaja en valores constantes?
- TODO: ¿cómo se modela la depreciación de cada tipo de auto?

## Relacionado en la vault técnica

- [estrategia (tecnica)](obsidian://open?vault=tecnica&file=testing%2Festrategia)

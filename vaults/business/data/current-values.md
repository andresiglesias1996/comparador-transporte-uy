---
titulo: Valores actuales
tipo: dato
area: datos
tags: [business, dato]
actualizado: 2026-12-01
responsable: Andrés
relacionados:
  - "[[sources]]"
  - "[[calculation-rules]]"
  - "[[hidden-costs]]"
---

# Valores actuales

Valores que usa el cálculo, cada uno con **procedencia y vigencia**: así un agente distingue lo actual, lo histórico y lo pendiente de validar.
Las fuentes (`F-xx`) están en [[sources]]. El formato de cada dato está descripto en la nota `conventions` de la vault técnica.

## Cómo leer las columnas

| Columna | Significado |
| --- | --- |
| Contexto | Dónde y a quién aplica (zona, plan, categoría, condición) |
| Fuente | ID de [[sources]] |
| Consultado | Fecha en que se abrió la fuente |
| Vigente desde / hasta | Período en que el valor rige; "—" en "hasta" = vigente sin fecha de fin conocida |
| Verificación | `verificado` (fuente primaria abierta) · `secundario` (prensa o portal, abierto) · `aproximado` (rango o estimación) · `por-revalidar` (pudo cambiar) · `pendiente` (sin fuente) |

## Energía

| Variable | Valor | Unidad | Contexto | Fuente | Consultado | Vigente desde | Vigente hasta | Verificación |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| precio_nafta_super | 87,01 | UYU/l | Nacional, Súper 95, precio máximo de venta al público | F-01 | 2026-12-01 | 2026-12-01 | — | verificado |
| precio_nafta_premium | 89,49 | UYU/l | Nacional, Premium 97, precio máximo de venta al público | F-18 | 2026-12-01 | 2026-12-01 | — | verificado |
| ute_simple_kwh | 6,744 | UYU/kWh | Residencial simple, tramo 1-100 kWh/mes; cargo fijo 324,9 UYU/mes | F-03 | 2026-11-25 | 2026-01-01 | — | verificado |
| ute_triple_valle_kwh | 2,443 | UYU/kWh | Residencial triple horario, 0 a 7 h; cargo fijo 488,0 UYU/mes | F-03 | 2026-11-25 | 2026-01-01 | — | verificado |
| ute_triple_llano_kwh | 5,172 | UYU/kWh | Residencial triple horario, llano | F-03 | 2026-11-25 | 2026-01-01 | — | verificado |
| ute_punta_kwh | 12,034 | UYU/kWh | Residencial doble y triple horario, punta | F-03 | 2026-11-25 | 2026-01-01 | — | verificado |
| ute_doble_fuera_punta_kwh | 4,771 | UYU/kWh | Residencial doble horario; cargo fijo 488,0 UYU/mes | F-03 | 2026-11-25 | 2026-01-01 | — | verificado |
| carga_publica_ca_kwh | 10,4 | UYU/kWh | Red UTE, carga lenta, con IVA; + 54,8 UYU por sesión | F-04 | 2026-11-25 | 2026-01-01 | — | verificado |
| carga_publica_cc_kwh | 11,8 | UYU/kWh | Red UTE, carga rápida, con IVA; + 132,9 UYU por sesión | F-04 | 2026-11-25 | 2026-01-01 | — | verificado |

Pendiente: confirmar si las tarifas residenciales del decreto incluyen IVA (una calculadora privada usa 2,98 UYU/kWh para el valle).

## Transporte público

| Variable | Valor | Unidad | Contexto | Fuente | Consultado | Vigente desde | Vigente hasta | Verificación |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| boleto_stm_1h_tarjeta | 52 | UYU/viaje | Montevideo, común, con tarjeta STM | F-10 | 2026-11-25 | 2026-01-05 | — | verificado |
| boleto_stm_2h_tarjeta | 78 | UYU/viaje | Montevideo, común, con tarjeta STM | F-10 | 2026-11-25 | 2026-01-05 | — | verificado |
| boleto_stm_1h_efectivo | 64 | UYU/viaje | Montevideo, común, efectivo | F-10 | 2026-11-25 | 2026-01-05 | — | verificado |
| boleto_suburbano_min | 59 | UYU/viaje | Suburbano metropolitano, 8 km | F-11 | 2026-11-25 | 2026-06-01 | — | verificado |
| boleto_suburbano_max | 139 | UYU/viaje | Suburbano metropolitano, 60 km | F-11 | 2026-11-25 | 2026-06-01 | — | verificado |
| velocidad_comercial_omnibus | 16 | km/h | Montevideo, promedio de la red | F-14 | 2026-11-25 | 2026-09 | — | secundario |

## Gastos fijos

| Variable | Valor | Unidad | Contexto | Fuente | Consultado | Vigente desde | Vigente hasta | Verificación |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| patente_ev_0km | 3 | % del valor de mercado sin IVA | Eléctrico 0 km | F-06 | 2026-11-25 | 2026-01-01 | 2026-12-31 | verificado |
| patente_ev_usado | 2,25 | % del valor de mercado sin IVA | Eléctrico usado | F-06 | 2026-11-25 | 2026-01-01 | 2026-12-31 | verificado |
| patente_nafta_0km | 5 | % del valor de mercado sin IVA | Combustión 0 km | F-06 | 2026-11-25 | 2026-01-01 | 2026-12-31 | verificado |
| patente_nafta_usado | 4,5 | % del valor de mercado sin IVA | Combustión usado | F-06 | 2026-11-25 | 2026-01-01 | 2026-12-31 | verificado |
| peaje_cat1_telepeaje | 167 | UYU/pasada | Categoría 1, con telepeaje (manual: 196,57) | F-07 | 2026-11-25 | 2026-06-01 | — | verificado |
| soa_basico | 3.500 | UYU/año | Auto, Montevideo | F-08 | 2026-11-25 | 2026-04 | — | aproximado |
| seguro_todo_riesgo | 5 | % del valor asegurado/año | Auto; Montevideo ×1,25 frente al interior | F-08 | 2026-11-25 | 2026-04 | — | aproximado |
| garaje_montevideo | 4.000 | UYU/mes | Montevideo; rango 3.500-5.600; moto ~1.500 | F-09 | 2026-11-25 | Sin fecha (avisos) | — | aproximado |
| estacionamiento_tarifado | 52 | UYU/hora | Montevideo, zonas tarifadas | F-16 | 2026-11-25 | 2025-11 | — | secundario |
| precio_cargador_domiciliario | — | UYU | — | — | — | — | — | pendiente |
| mantenimiento_anual_nafta | — | UYU/año | — | — | — | — | — | pendiente |
| mantenimiento_anual_ev | — | UYU/año | Service BYD ~USD 130 a 20.000 km según testimonios | — | — | — | — | pendiente |

## IMESI de autos eléctricos

| Valor de importación | IMESI | Contexto | Fuente | Consultado | Vigente desde | Verificación |
| --- | --- | --- | --- | --- | --- | --- |
| Hasta USD 19.000 | 0% | Eléctricos a batería | F-05 | 2026-11-25 | 2027-01-01 | secundario |
| USD 19.001 a 27.000 | 5% | Eléctricos a batería | F-05 | 2026-11-25 | 2027-01-01 | secundario |
| Más de USD 27.000 | 9% | Eléctricos a batería | F-05 | 2026-11-25 | 2027-01-01 | secundario |

`secundario`: el decreto existe en IMPO, pero las tasas salen de prensa. El MEF analiza postergarlo; revalidar antes de enero de 2027.

## Modelos de autos eléctricos (ejemplos)

| Modelo | Precio | Batería | Contexto | Fuente | Consultado | Vigente desde | Verificación |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BYD Seagull EV300 GLi | USD 18.990 | 30,08 kWh | Precio con rebaja | F-12 | 2026-11-25 | 2026-07 | secundario |
| BYD Seagull EV380 GSi | USD 20.990 | 38 kWh | Precio con rebaja | F-12 | 2026-11-25 | 2026-07 | secundario |
| BYD Surf | USD 22.990 | 43,2 kWh | Precio con rebaja | F-12 | 2026-11-25 | 2026-07 | secundario |
| BYD Yuan Pro GSi Plus | USD 29.990 | 45,12 kWh | Precio con rebaja | F-12 | 2026-11-25 | 2026-07 | secundario |

Consumo y autonomía de cada modelo: `pendiente`.

## Clima

| Variable | Valor | Unidad | Contexto | Fuente | Consultado | Período | Verificación |
| --- | --- | --- | --- | --- | --- | --- | --- |
| dias_lluvia_montevideo | 118 / 135 | días/año | Estación Carrasco | F-15 | 2026-11-25 | 2023 / 2024 | verificado |

## Históricos

Valores que ya no rigen. Sirven para ver tendencias; **el cálculo no los usa**.

| Variable | Valor | Contexto | Fuente | Vigente desde | Vigente hasta |
| --- | --- | --- | --- | --- | --- |
| precio_nafta_super | 90,45 | Nacional, Súper 95, precio máximo; se mantuvo sin cambios en noviembre | F-01 | 2026-11-01 | 2026-11-30 |
| precio_nafta_super | 90,45 | Nacional, Súper 95, precio máximo; fijado con una suba de 2% | F-19 | 2026-10-01 | 2026-10-31 |
| precio_nafta_premium | 93,01 | Nacional, Premium 97, precio máximo | F-18 | 2026-11-01 | 2026-11-30 |
| precio_nafta_premium | 92,32 | Nacional, Premium 97, PVP de referencia de URSEA (no es el precio máximo) | F-02 | 2026-09-01 | 2026-09-30 |
| boleto_stm_1h_tarjeta | 50 | Montevideo, con tarjeta STM | F-17 | 2025-07 | 2026-01-04 |
| boleto_stm_1h_tarjeta | 49 | Montevideo, con tarjeta STM | F-17 | 2025-01 | 2025-06 |
| boleto_stm_1h_tarjeta | 45 | Montevideo, con tarjeta STM | F-17 | 2024-01 | 2024-12 |
| boleto_stm_1h_tarjeta | 42 | Montevideo, con tarjeta STM | F-17 | 2023-01 | 2023-12 |

## Relacionado en la vault técnica

- [conventions (technical)](obsidian://open?vault=technical&file=conventions)

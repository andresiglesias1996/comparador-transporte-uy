---
titulo: Gastos ocultos
tipo: concepto
area: dominio
tags: [negocio, concepto]
actualizado: 2026-11-25
responsable: Andrés
relacionados:
  - "[[2026-11-25-gastos-impuestos-sintesis]]"
  - "[[medios-transporte]]"
  - "[[factores]]"
  - "[[reglas-calculo]]"
  - "[[pendientes-negocio]]"
---

# Gastos ocultos

Gastos que la gente no tiene en cuenta al comparar medios de transporte y que pueden dar vuelta el resultado.
La web los tiene que mostrar siempre, aunque la persona no los mencione. Ningún monto está cargado todavía.

## Por medio

| Gasto oculto | Auto eléctrico | Auto nafta | Moto | Bici / bici eléctrica | Monopatín | Ómnibus |
| --- | --- | --- | --- | --- | --- | --- |
| Depreciación (pérdida de valor) | Sí | Sí | Sí | Baja | Sí | — |
| Intereses de financiación | Si financia | Si financia | Si financia | Raro | Raro | — |
| Seguro obligatorio y voluntario | Sí | Sí | Sí | Opcional | Opcional | — |
| Patente | Sí | Sí | Sí | — | A verificar | — |
| Garaje o estacionamiento | Sí | Sí | Sí | Lugar seguro | Lugar seguro | — |
| Peajes | Sí | Sí | Sí | — | — | — |
| Multas y estacionamiento tarifado | Sí | Sí | Sí | — | A verificar | — |
| Inspección técnica / libreta | A verificar | A verificar | A verificar | — | — | — |
| Cubiertas | Sí (más desgaste por peso) | Sí | Sí | Sí | Sí | — |
| Batería de reemplazo | Fuera de garantía | 12 V | 12 V | Eléctrica: sí | Sí | — |
| Instalación de cargador y aumento de potencia con UTE | Sí | — | Si es eléctrica | — | — | — |
| Equipamiento (casco, candado, luces, ropa de lluvia) | — | — | Sí | Sí | Sí | — |
| Robo (pérdida o deducible) | Sí | Sí | Alto | Alto | Alto | — |
| Tiempo de espera y trasbordos | — | — | — | — | — | Sí |
| Viajes que igual se hacen en taxi o app | Pocos | Pocos | Lluvia | Lluvia, distancia | Lluvia, distancia | Noche, sin línea |

## Montos verificados

De [[2026-11-25-gastos-impuestos-sintesis]]; el detalle con fuente y fecha está en [[valores-actuales]].

| Gasto | Monto |
| --- | --- |
| Patente | Eléctrico 3% (0 km) o 2,25% (usado) del valor de mercado sin IVA; nafta 5% o 4,5% |
| Peaje categoría 1 | UYU 167 con telepeaje, UYU 196,57 manual |
| SOA básico | ~UYU 3.500 por año |
| Seguro todo riesgo | ~5% del valor asegurado por año (Montevideo ×1,25) |
| Garaje en Montevideo | ~UYU 4.000 por mes (rango 3.500-5.600; moto ~1.500) |
| Estacionamiento tarifado | UYU 52 por hora |
| Aumento de potencia con UTE para cargar | Sin costo entre 1,4 y 9 kW monofásico |
| IMESI de eléctricos desde 2027 | 0%, 5% o 9% según el valor de importación |

Siguen sin monto: inspección técnica, cubiertas, baterías de reemplazo, cargador e instalación, equipamiento, robo y viajes en taxi o app.

## Cómo entran en el cálculo

- Los gastos con monto anual (seguro, patente, garaje, peajes) suman a `otros_fijos` en R-03.
- Depreciación e intereses entran en R-05 a R-07.
- Los que dependen del uso (cubiertas, baterías) se prorratean por km o por año de vida útil.
- Los viajes que igual se hacen en taxi o app suman un costo extra por medio (TODO: definir cómo estimarlo).

## Preguntas abiertas

- TODO: montos de cada gasto en Uruguay (investigación "gastos e impuestos").
- TODO: ¿qué gastos pide la web a la persona y cuáles estima con valores por defecto?

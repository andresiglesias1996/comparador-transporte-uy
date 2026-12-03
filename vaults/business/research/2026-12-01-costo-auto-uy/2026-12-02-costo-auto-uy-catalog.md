---
titulo: "Catálogo del MVP: datos de los siete autos"
tipo: investigacion
area: datos
tags: [business, investigacion]
actualizado: 2026-12-02
responsable: sesión principal
relacionados:
  - "[[2026-12-01-costo-auto-uy-synthesis]]"
  - "[[2026-12-01-costo-auto-uy-data]]"
  - "[[2026-12-01-costo-auto-uy-consumption]]"
---

# Catálogo del MVP: datos de los siete autos

Precio, batería, consumo y autonomía de los siete autos que la persona eligió para el catálogo del MVP (2026-12-02): los más
vendidos de 2025 según ACAU ([[2026-12-01-costo-auto-uy-data]]). Hay precio con fuente para los siete. Faltan el consumo del
Dongfeng Nammi, un consumo verificado del Renault Kwid y el mantenimiento de los cuatro autos que se suman.

## Hallazgos

### Eléctricos

| Auto | Precio | Batería | Consumo | Autonomía | Estado |
| --- | --- | --- | --- | --- | --- |
| BYD Seagull EV300 | US$ 18.990 [1] | 30,08 kWh [1] | 9,4 kWh/100 km, sin ciclo [2] | 300 km CLTC [2] | secundario |
| BYD Yuan Pro GS | US$ 27.990 [1] | 45,12 kWh [1][3] | 12,2 kWh/100 km, mixto declarado por BYD, sin ciclo [3] | 380 km NEDC [3] | secundario |
| Dongfeng Nammi 330 | US$ 18.990 [1] | 31,4 kWh [1][4] | `pendiente`: la marca no lo publicó [4][5] | 330 km CLTC [4] | secundario |

- CLTC y NEDC son ciclos optimistas: la autonomía real suele ser menor. Una búsqueda dio 237 km WLTP para el Nammi 330, pero esa
  página no se abrió: `sin verificar`.

### A nafta nuevos

| Auto | Precio | Consumo ciudad / ruta | Estado del consumo |
| --- | --- | --- | --- |
| Chevrolet Onix LT 1.0 | US$ 18.990 [1] | 13,7 / 17,7 km/l, PBEV 2026 de Brasil ([[2026-12-01-costo-auto-uy-consumption]]) | por-revalidar |
| Hyundai HB20 1.0 Comfort M/T | US$ 16.990 [1] | 13,3 / 15,4 km/l, PBEV 2026 de Brasil, fila "HB20 Sense 1.0 M-5" [6] | por-revalidar |
| Renault Kwid Evolution 1.0 SCe | US$ 14.500 [1] | `pendiente` | — |

- Kwid: una búsqueda atribuye 15,3 / 15,7 km/l al catálogo de Renault Uruguay de julio de 2025 y a INMETRO, pero el catálogo
  devolvió 404. En la tabla PBEV extraída, las filas del Kwid están corridas de columna y no se pueden usar.
- HB20: la versión de Brasil (Sense) no es la misma que la Comfort de Uruguay; los dos son 1.0 manuales.

### A nafta usado

Chevrolet Onix 2018-2021: mediana US$ 11.495 en avisos ([[2026-12-01-costo-auto-uy-used]]). Consumo: el del Onix nuevo, `por-revalidar`.

### Mantenimiento

Solo hay datos del BYD (USD 130 cada 20.000 km, secundario) y del Onix (services de Brasil, por-revalidar), en
[[2026-12-01-costo-auto-uy-maintenance]]. Para el Yuan Pro, el Nammi, el HB20 y el Kwid no hay datos: `pendiente`.

## Preguntas abiertas

- TODO: consumo del Dongfeng Nammi 330 (WLTP o ficha del importador, Fidocar).
- TODO: consumo del Renault Kwid 1.0 SCe con fuente abierta (catálogo vigente de Renault Uruguay).
- TODO: mantenimiento del Yuan Pro, el Nammi, el HB20 y el Kwid.
- TODO: autonomía WLTP de los tres eléctricos, para la viabilidad.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Autoblog: precios 0 km](https://www.autoblog.com.uy/p/precios-0km.html) | Precios con IVA de los siete autos 0 km; baterías de Seagull, Yuan Pro y Nammi | 2026-12 (última actualización) | 2026-12-02 |
| 2 | [Autoblog: lanzamiento BYD Seagull MY2025](https://www.autoblog.com.uy/2024/10/lanzamiento-byd-seagull-my2025.html) | Seagull EV300: 9,4 kWh/100 km y 300 km CLTC | 2024-10 | 2026-12-01 |
| 3 | [Autoblog: lanzamiento BYD Yuan Pro](https://www.autoblog.com.uy/2024/08/lanzamiento-byd-yuan-pro.html) | Yuan Pro GS: 45,12 kWh, 380 km NEDC, 12,2 kWh/100 km | 2024-08-07 | 2026-12-02 |
| 4 | [Autoblog: lanzamiento Nammi 330 y 430](https://www.autoblog.com.uy/2024/09/lanzamientos-nammi-330-y-430.html) | Nammi 330: 31,4 kWh, 330 km CLTC; sin consumo | 2024-09-02 | 2026-12-02 |
| 5 | [Autoblog: prueba Nammi 430](https://www.autoblog.com.uy/2024/11/probamos-al-nammi-by-dongfeng-430-un.html) | Sin consumo medido ni declarado | 2024-11-27 | 2026-12-02 |
| 6 | [Tabla PBEV 2026 (INMETRO, copia en ndmais.com.br)](https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf) | HB20 Sense 1.0 M-5: 13,3 / 15,4 km/l con gasolina | 2026-02-27 | 2026-12-02 |

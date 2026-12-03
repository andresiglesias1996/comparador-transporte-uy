---
titulo: "Costo total mensual del auto en Uruguay: síntesis"
tipo: investigacion
area: datos
tags: [business, investigacion]
actualizado: 2026-12-02
responsable: sesión principal
relacionados:
  - "[[2026-12-01-costo-auto-uy-official]]"
  - "[[2026-12-01-costo-auto-uy-data]]"
  - "[[2026-12-01-costo-auto-uy-practice]]"
  - "[[2026-12-01-costo-auto-uy-consumption]]"
  - "[[2026-12-01-costo-auto-uy-used]]"
  - "[[2026-12-01-costo-auto-uy-maintenance]]"
  - "[[2026-12-02-costo-auto-uy-catalog]]"
---

# Costo total mensual del auto en Uruguay: síntesis

La energía y el combustible tienen valores oficiales vigentes: luz de UTE (simple, doble horario y carga pública) y nafta Súper
(90,45 $/l desde el 01/10/2026). Para los autos típicos hay precios 0 km en USD (BYD Seagull y Chevrolet Onix). La patente se
conoce como porcentaje del valor de mercado. El consumo del Seagull (9,4 a 9,6 kWh/100 km) y el precio de un Onix usado
(mediana US$ 11.495) tienen fuente secundaria o aproximada. Seguro y depreciación solo tienen estimaciones. Faltan con fuente el
**consumo del Onix** y el **mantenimiento** del auto a nafta.

## Respuesta

- **Energía en casa:** UTE Residencial Simple (6,744 / 8,452 / 10,539 $/kWh por tramo) y Doble Horario (fuera de punta
  4,771 $/kWh y punta 12,034 $/kWh), vigentes desde el 01/01/2026 (Decreto 339/2025). Lo más probable es que no incluyan IVA. Ver [[2026-12-01-costo-auto-uy-official]].
- **Carga pública UTE:** 10,4 $/kWh (lenta) y 11,8 $/kWh (rápida), más un cargo base por carga de 54,8 $ y 132,9 $, con IVA.
  Vigentes hasta el 31/12/2026.
- **Nafta Súper:** 90,45 $/l desde el 01/10/2026 (precio máximo del Poder Ejecutivo).
- **Patente 2026:** eléctrico 3 % (0 km) y 2,25 % (usado); combustión 5 % (0 km) y 4,5 % (usado), sobre el valor de mercado sin IVA.
- **Autos típicos (ventas 2025, ACAU):** eléctrico BYD Seagull (US$ 18.990 a 22.990 según versión); nafta nuevo Chevrolet Onix
  (Onix LT 1.0, US$ 18.990). Ver [[2026-12-01-costo-auto-uy-data]].
- **Consumo:**
  - BYD Seagull: 9,4 kWh/100 km (EV300) y 9,6 kWh/100 km (EV380). Son de prensa uruguaya y no dicen el ciclo de medición.
    El Seagull Surf da 15,6 kWh/100 km WLTP.
  - Chevrolet Onix: no hay dato uruguayo (ni URSEA ni Chevrolet Uruguay lo publican). Como provisorio, con el OK de la persona,
    se usa el dato de Brasil (PBEV 2026, INMETRO): 13,7 km/l en ciudad y 17,7 km/l en ruta con gasolina, versión manual.
    Queda `por-revalidar`.

  Ver [[2026-12-01-costo-auto-uy-consumption]].
- **Onix usado 2018-2021:** precio de aviso entre US$ 8.990 y 15.490, mediana US$ 11.495 (48 avisos de Mercado Libre Uruguay al
  2026-12-01). Es el 61 % del 0 km. Ver [[2026-12-01-costo-auto-uy-used]].
- **Mantenimiento a nafta:** sin precio en Uruguay. Como provisorio se usan los services de precio fijo del Onix en Brasil:
  R$ 4.524 hasta 60.000 km, unos 0,55 $/km con el real a 7,25 $ (`por-revalidar`, cotización `aproximado`).
  Ver [[2026-12-01-costo-auto-uy-maintenance]].
- **Seguro (estimación):** terceros completo para un auto de US$ 15.000 en Montevideo: $U 16.625 a 18.594 por año.
- **Depreciación (estimación):** un usado de 3 a 5 años vale 70 % del 0 km y uno de 6 a 10 años vale 45 %.
- **Mantenimiento:** service de un BYD cada 20.000 km, unos USD 130 (secundario). Para nafta no hay cifra. Ver [[2026-12-01-costo-auto-uy-practice]].
- **Dólar:** 40,188 $/US$ (interbancario al 30/10/2026, publicado por DGI).

Los datos de los siete autos del catálogo están en [[2026-12-02-costo-auto-uy-catalog]].

## En qué coinciden, se contradicen o faltan

- **Coinciden:** la tarifa de doble horario (decreto y prensa) y que la carga pública cuesta varias veces más que la carga en casa
  (UYU 37 contra UYU 195 cada 100 km, Montevideo Portal 2026-10-06).
- **Se contradicen:**
  - IVA de la tarifa residencial: el decreto no lo dice y la prensa da los mismos valores × 1,22.
  - Batería del Seagull: 38,00 o 38,88 kWh.
  - Costo de la carga en casa cada 100 km: $37 o cerca de $45, según los kWh/100 km que se supongan.
- **Faltan (con dato de Brasil provisorio):**
  - El consumo del Onix en Uruguay y el ciclo de medición del consumo del Seagull.
  - El mantenimiento a nafta en pesos.
- **Faltan además:**
  - Los km por año de un conductor (no hacen falta para el MVP, porque la persona carga sus recorridos).
  - La patente en pesos por modelo.
  - Una tarifa publicada de seguro.
  - El precio de una wallbox con su instalación.
  - Premium 97 vigente.

## Fuentes principales

| Valor | Fuente | Fecha del dato | Estado |
| --- | --- | --- | --- |
| Tarifas residenciales UTE | [Decreto 339/2025 (IMPO)](https://www.impo.com.uy/bases/decretos/339-2025) | vigente desde 2026-01-01 | verificado (IVA por-revalidar) |
| Carga pública UTE | [El Observador, 2026-01-10](https://www.elobservador.com.uy/ute-aplico-un-nuevo-ajuste-el-precio-la-carga-vehiculos-electricos-la-red-publica-n6030591) | 2026-01-10 a 2026-12-31 | secundario |
| Nafta Súper | [Presidencia](https://www.gub.uy/presidencia/comunicacion/noticias/combustibles-ejecutivo-continua-estrategia-amortiguacion-fija-precios-debajo) | desde 2026-10-01 | verificado |
| Patente (alícuotas) | [MIEM, beneficios VE](https://www.gub.uy/ministerio-industria-energia-mineria/politicas-y-gestion/otros-beneficios-aplicables-ve) | año 2026 | verificado |
| Precios 0 km | [Autoblog, precios 0 km](https://www.autoblog.com.uy/p/precios-0km.html) | 2026-11-30 | secundario |
| Ventas 2025 | [Autoblog (ACAU)](https://www.autoblog.com.uy/2026/02/ventas-2025-los-10-automoviles-mas.html) | 2025 | secundario |
| Seguro | [Cuánto me cuesta, seguro](https://cuantomecuesta.com/uy/seguro-automotor/) | 2026-04 | aproximado |
| Depreciación | [Cuánto me cuesta, comprar auto](https://cuantomecuesta.com/uy/comprar-auto/) | 2026-04 | aproximado |
| Service BYD | [datosuruguay](https://datosuruguay.com/autos-electricos/byd/experiencias/mantenimiento-y-fallas?page=3) | sin fecha | secundario |
| Consumo Seagull | [Autoblog, lanzamiento BYD Seagull](https://www.autoblog.com.uy/2024/10/lanzamiento-byd-seagull-my2025.html) | 2024-10-16 | secundario |
| Onix usado | [Mercado Libre Uruguay](https://autos.mercadolibre.com.uy/chevrolet/onix/2018-2021/) | 2026-12-01 | aproximado |
| Dólar | [DGI, cotizaciones](https://www.gub.uy/direccion-general-impositiva/datos-y-estadisticas/datos/cotizaciones-interbancarias) | 2026-10-30 | verificado |

## Cambios propuestos a la base (no aplicados)

Se aplican solo con el OK de la persona:

- Crear la nota de valores vigentes del auto (`vaults/business/data/`) con los valores de "Respuesta", cada uno con su fuente,
  vigencia y estado.
- Marcar como `pendiente` el consumo del Onix y el mantenimiento a nafta hasta tener fuente.

## Preguntas abiertas

- TODO: consumo L/100 km del Chevrolet Onix con fuente (registro de URSEA, consulta al 0800 8773 o ficha oficial).
- TODO: ciclo de medición del consumo del BYD Seagull.
- TODO: costo anual de mantenimiento de un auto a nafta en Uruguay (presupuesto de un concesionario).
- TODO: confirmar si las tarifas residenciales de UTE del Decreto 339/2025 llevan IVA.

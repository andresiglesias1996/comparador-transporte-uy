---
titulo: Factores que influyen en la decisión
tipo: concepto
area: dominio
tags: [negocio, concepto]
actualizado: 2026-11-23
responsable: Andrés
relacionados:
  - "[[perfiles-usuario]]"
  - "[[reglas-calculo]]"
  - "[[fuentes]]"
  - "[[valores-actuales]]"
---

# Factores que influyen en la decisión

Lista de todo lo que puede inclinar la balanza a favor o en contra del auto eléctrico.
Cada factor indica qué dato necesita y de dónde sale.

## Distancia y recorrido

Se calculan a partir de los recorridos que ingresa la persona (ver arquitectura en la vault técnica).

| Factor | Por qué importa | Dato que necesita | Fuente |
| --- | --- | --- | --- |
| Distancia por recorrido y medio | Define costo y viabilidad (la ruta en bici no es la del auto) | km por medio | Servicio de ruteo |
| Tiempo puerta a puerta | Un medio barato puede ser inviable por tiempo | minutos por medio, incluye esperas | Servicio de ruteo / horarios de ómnibus |
| Ciclovías en el recorrido | Seguridad y comodidad para bici, bici eléctrica y monopatín | % del recorrido con ciclovía | Datos abiertos de la Intendencia de Montevideo + OpenStreetMap (ver arquitectura) |
| Pendientes | La bici común se complica con subidas | desnivel del recorrido | Servicio de ruteo / datos de elevación |
| Líneas de ómnibus | Si hay conexión directa o con trasbordos | líneas, frecuencia | Datos del sistema de transporte |
| Clima | Lluvia y viento afectan bici, monopatín y moto | 118 a 135 días de lluvia al año en Montevideo (2023-2024) | [[valores-actuales]] |
| Seguridad vial y robo | Pesa en bici, monopatín y moto | Motos: 50% de los fallecidos en 2025; robos de dos ruedas sin estadística oficial | [[2026-11-25-dos-ruedas-sintesis]] |
| Dónde guardar o cargar | Sin lugar seguro, el medio no es viable | sí / no, en origen y destino | Persona |

## Uso y movilidad

| Factor | Por qué importa | Dato que necesita | Fuente |
| --- | --- | --- | --- |
| Km por año | Cuantos más km, más pesa el ahorro por km del eléctrico | km/año del usuario | Usuario |
| Tipo de recorrido (ciudad / ruta) | El eléctrico rinde mejor en ciudad; en ruta baja la autonomía | % ciudad vs ruta | Usuario |
| Viajes largos al año | Puede requerir cargas en ruta o un auto alternativo | cantidad y distancia | Usuario |
| Transporte actual | Cambia contra qué se compara (nafta, bondi, mixto) | perfil del usuario | Usuario |

## Costos de compra

| Factor | Por qué importa | Dato que necesita | Fuente |
| --- | --- | --- | --- |
| Precio del eléctrico | Mayor inversión inicial | precio de lista | [[valores-actuales]] |
| Valor de reventa del auto actual | Reduce lo que hay que poner | valor de mercado del usado | Usuario / guías de precios |
| Financiación | Los intereses pueden cambiar el resultado | tasa, plazo, anticipo | Usuario |
| Impuestos a la compra (IMESI, IVA, aranceles) | En Uruguay el IMESI y otros tributos cambian mucho el precio final según el tipo de motor | régimen vigente | [[fuentes]] |
| Cargador domiciliario | Costo extra de instalación | precio equipo + instalación | [[valores-actuales]] |

## Costos de uso

| Factor | Por qué importa | Dato que necesita | Fuente |
| --- | --- | --- | --- |
| Precio de la nafta | Costo por km del auto actual | UYU/litro | [[valores-actuales]] |
| Consumo del auto a nafta | Costo por km del auto actual | litros/100 km | Usuario / ficha técnica |
| Tarifa eléctrica | Costo por km del eléctrico | UYU/kWh según distribuidora y categoría | [[valores-actuales]] |
| Consumo del eléctrico | Costo por km del eléctrico | kWh/100 km | Ficha técnica |
| Carga pública | Suele ser más cara que en casa | UYU/kWh en cargadores públicos | [[valores-actuales]] |
| Tarifa del ómnibus (STM u otro sistema) | Costo actual de quien no tiene auto | UYU/viaje y viajes/mes | Usuario / [[valores-actuales]] |
| Mantenimiento | El eléctrico tiene menos piezas de desgaste | costo anual estimado | [[valores-actuales]] |
| Seguro | Puede variar entre eléctrico y nafta | cotización anual | Usuario / [[valores-actuales]] |
| Patente | Algunas jurisdicciones tienen beneficios para eléctricos | alícuota por jurisdicción | [[fuentes]] |
| Estacionamiento / peajes | Beneficios locales posibles | según ciudad | [[fuentes]] |

## Factores de largo plazo

| Factor | Por qué importa | Dato que necesita |
| --- | --- | --- |
| Depreciación | Cuánto vale el auto al final del horizonte | % de pérdida de valor por año |
| Vida útil de la batería | Riesgo de reemplazo costoso | garantía en años / km |
| Inflación y tipo de cambio | Los precios en UYU cambian y muchos autos se cotizan en USD | supuesto de proyección |
| Evolución de tarifas | Subas de luz o nafta cambian el resultado | escenarios |

## Factores no económicos

- **Dónde cargar**: ¿tiene cochera con enchufe? Sin carga en casa, el eléctrico pierde gran parte de la ventaja.
- **Infraestructura de carga** en su zona y en las rutas que usa.
- **Tiempo de viaje**: pasar del bondi al auto puede ahorrar horas por semana.
- **Ambiental**: emisiones (depende de cómo se genera la electricidad).

## Preguntas abiertas

- TODO: definir qué factores entran en la versión 1 y cuáles quedan para después.

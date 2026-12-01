---
titulo: "Energía: síntesis"
tipo: investigacion
area: datos
tags: [business, investigacion]
actualizado: 2026-12-01
responsable: Andrés
relacionados:
  - "[[2026-11-25-energy-official]]"
  - "[[2026-11-25-energy-data]]"
  - "[[2026-11-25-energy-practice]]"
  - "[[current-values]]"
  - "[[sources]]"
---

# Energía: síntesis

Cargar un auto eléctrico en casa con el plan Triple Horario de UTE (valle 2,443 UYU/kWh) cuesta del orden de
**UYU 30 cada 100 km**, frente a unos **UYU 600-650 cada 100 km** de un auto a nafta (Súper 90,45 UYU/l).
La carga pública de UTE es unas 4-5 veces más cara que la carga en casa y tuvo problemas de disponibilidad en temporada.

Notas de los investigadores: [[2026-11-25-energy-official]] · [[2026-11-25-energy-data]] · [[2026-11-25-energy-practice]]

## Datos que coinciden

| Dato | Valor | Vigencia | Fuente |
| --- | --- | --- | --- |
| Nafta Súper 95 (precio fijado) | 90,45 UYU/l | Desde oct. 2026, se mantiene en nov. 2026 | MIEM [1] |
| Nafta Premium 97 (PVP de referencia URSEA) | 92,32 UYU/l | Set. 2026 | URSEA [2] |
| UTE Simple (1-100 kWh/mes) | 6,744 UYU/kWh + cargo fijo 324,9 | Desde 1/1/2026 | Decreto 339/2025 [3] |
| UTE Doble Horario | Punta 12,034 · fuera de punta 4,771 UYU/kWh; cargo fijo 488,0 | Desde 1/1/2026 | [3] |
| UTE Triple Horario | Valle 2,443 (0-7 h) · llano 5,172 · punta 12,034 UYU/kWh; cargo fijo 488,0 | Desde 1/1/2026 | [3] |
| Carga pública UTE lenta (CA) | 10,4 UYU/kWh con IVA + cargo base 54,8 | Desde ene. 2026 | UTE [4], El Observador [5] |
| Carga pública UTE rápida (CC) | 11,8 UYU/kWh con IVA + cargo base 132,9 | Desde ene. 2026 | UTE [4], [5] |
| Plan recomendado para cargar en casa | Triple Horario, carga nocturna | — | UTE [6] |

Los valores de UTE en la tabla están sin IVA, salvo donde se indica; hay que confirmar si el decreto los expresa con o sin IVA.

## Contradicciones

- **Cuántos cargadores públicos hay:** 118 terminales (Electromaps, ene. 2026), 392 (oct. 2025), 450 (UTE, ene. 2026) y más de 500 (Ámbito, jul. 2026). Probablemente cuentan cosas distintas (puntos o conectores) en fechas distintas.
- **Precio de la carga pública:** una página de UTE sin fecha da 7,54 y 8,57 + IVA; la vigente desde enero de 2026 da 10,4 y 11,8 con IVA. Se toma la de 2026.
- **Suba de la carga rápida:** se informa +5% en el titular y +56% en el detalle (10,8 → 11,8 es +9%). Sin resolver.
- **Costo en casa:** ~0,4 UYU/km y ~30 UYU/100 km son coherentes entre sí; la calculadora privada usa 2,98 UYU/kWh (con IVA) frente a 2,443 del decreto.

## Lo que falta

- Precio máximo vigente de Premium 97 para noviembre de 2026 (resuelto el 2026-12-01, ver Correcciones).
- Confirmar si siguen los beneficios de UTE para particulares (la bonificación del 30% se informa terminada).
- Tarifas de cargadores privados.
- Datos sobre quien vive en un apartamento sin cochera (el ~80% de las cargas se hace en hogares).
- Cobertura de cargadores en rutas nacionales.

## Propuestas para la base (aplicadas el 2026-11-25)

1. Cargar en [[current-values]]: nafta Súper 90,45 UYU/l, Premium 92,32 UYU/l (referencia), UTE Triple Horario valle 2,443 UYU/kWh, carga pública CA 10,4 y CC 11,8 UYU/kWh, con fuente y fecha.
2. Agregar a [[sources]]: comunicado mensual del MIEM, PVP de referencia de URSEA, decreto de tarifas de UTE en IMPO y la página de precios de carga de UTE.
3. En las reglas de cálculo, usar por defecto el plan Triple Horario para quien carga en casa de noche.

## Correcciones (2026-12-01)

- **Vigencia de la Súper a 90,45 UYU/l:** rigió del 1/10/2026 al 30/11/2026. Se fijó desde el 1/10/2026 ([Presidencia, 30/09/2026](https://www.gub.uy/presidencia/comunicacion/noticias/combustibles-ejecutivo-continua-estrategia-amortiguacion-fija-precios-debajo)) y se mantuvo sin cambios desde el 1/11/2026 ([MIEM, 30/10/2026](https://www.gub.uy/ministerio-industria-energia-mineria/comunicacion/noticias/precios-combustibles-se-mantienen-sin-cambios-noviembre); [URSEA, 30/10/2026](https://www.gub.uy/unidad-reguladora-servicios-energia-agua/comunicacion/noticias/ursea-determino-valor-del-pmit-poder-ejecutivo-actualizo-pvp-0)). Las fechas que daban estas notas (1/10 y 1/11) no se contradicen: una es cuando se fijó el precio y la otra cuando se mantuvo.
- **Diciembre 2026:** desde el 1/12/2026 la Súper 95 cuesta 87,01 UYU/l y la Premium 97 89,49 UYU/l ([MIEM, 30/11/2026](https://www.gub.uy/ministerio-industria-energia-mineria/comunicacion/noticias/baja-38-precio-nafta-gasoil-se-mantiene-sin-cambios-diciembre); [URSEA, 30/11/2026](https://www.gub.uy/unidad-reguladora-servicios-energia-agua/comunicacion/noticias/ursea-determino-valor-del-pmit-poder-ejecutivo-actualizo-pvp-1)). Los valores vigentes y los históricos están en [[current-values]] (fuentes F-01, F-18 y F-19 de [[sources]]). Las cifras de 90,45 que siguen en esta nota son las que encontró la investigación del 2026-11-25.
- **Premium 97:** el precio máximo de venta al público sí se publica, en la noticia mensual de URSEA sobre PMIT y PVP: 93,01 UYU/l desde el 1/11/2026 ([URSEA, 30/10/2026](https://www.gub.uy/unidad-reguladora-servicios-energia-agua/comunicacion/noticias/ursea-determino-valor-del-pmit-poder-ejecutivo-actualizo-pvp-0)) y 89,49 UYU/l desde el 1/12/2026. Lo que dice esta nota sobre que no se encontró ese precio queda superado.

## Fuentes

| # | Fuente | Qué respalda |
| --- | --- | --- |
| 1 | [MIEM: precios de combustibles sin cambios en noviembre](https://www.gub.uy/ministerio-industria-energia-mineria/comunicacion/noticias/precios-combustibles-se-mantienen-sin-cambios-noviembre) | Nafta Súper 90,45 |
| 2 | [URSEA: PVP de referencia](https://www.gub.uy/unidad-reguladora-servicios-energia-agua/comunicacion/publicaciones/precios-venta-publico-referencia-para-gasolinas-gasoil-50-s-pmit-2) | Premium 97 |
| 3 | [IMPO: decreto 339/2025](https://www.impo.com.uy/bases/decretos/339-2025) | Tarifas residenciales de UTE 2026 |
| 4 | [UTE: nuevos precios de carga en la vía pública](https://www.ute.com.uy/nuevos-precios-de-carga-en-la-viapublica) | Carga pública 2026 |
| 5 | [El Observador: fin de las bonificaciones de UTE](https://www.elobservador.com.uy/hacia-el-fin-las-bonificaciones-ute-proyecta-nuevos-ajustes-el-precio-la-carga-vehiculos-electricos-n6045583/amp) | Carga pública y fin de bonificaciones |
| 6 | [UTE: movilidad sostenible](https://ute.com.uy/movilidad-sostenible-carga) | Recomendación de Triple Horario |
| 7 | [MIEM: precios de la red de carga](https://www.gub.uy/ministerio-industria-energia-mineria/politicas-y-gestion/precios-red-carga) | Carga en el hogar con la tarifa del suministro |
| 8 | [UTE: precios actuales](https://www.ute.com.uy/clientes/mi-factura/precios-actuales) | Tarifas vigentes |
| 9 | [Forbes Argentina: pagar 30 por 100 km](https://www.forbesargentina.com/autos/pagar-30-recorrer-100-km-boom-electrico-comienza-masificarse-desafia-infraestructura-cargadores-n79240) | ~UYU 30/100 km en casa (datos de Uruguay) |
| 10 | [Montevideo Portal: odisea para cargar en Punta del Este](https://www.montevideo.com.uy/Noticias/-Complicado-y-gente-molesta--la-odisea-de-cargar-autos-electricos-en-Punta-del-Este-uc949398) | Esperas y conectores fuera de servicio |
| 11 | [Forbes Argentina: verano eléctrico en Maldonado y Rocha](https://www.forbesargentina.com/negocios/verano-electrico-temporada-expone-cuello-botella-cargadores-maldonado-rocha-n84552) | Cuello de botella en temporada |
| 12 | [DatosUruguay: experiencias de dueños de BYD](https://datosuruguay.com/autos-electricos/byd/experiencias/carga?page=4) | Gasto mensual de un caso real |
| 13 | [DatosUruguay: calculadora](https://datosuruguay.com/calculadora-auto-electrico) | Costo por km eléctrico vs nafta |
| 14 | [Montevideo Portal: ¿vale la pena un eléctrico?](https://www.montevideo.com.uy/Airbag/-Vale-la-pena-pasarse-a-un-auto-electrico-en-Uruguay--uc921834) | Costo por km |
| 15 | [Ámbito: subsidio a comercios con cargadores](https://www.ambito.com/uruguay/ute-subsidiara-comercios-que-cedan-espacios-cargadores-autos-electricos-n6304178) | Más de 500 cargadores |
| 16 | [Ámbito: recarga domiciliaria](https://www.ambito.com/uruguay/la-recarga-domiciliaria-autos-electricos-desafia-empresarios-estaciones-servicios-buscar-alternativas-n6251183) | ~80% de cargas en hogares |

El resto de las fuentes está en cada nota de investigador.

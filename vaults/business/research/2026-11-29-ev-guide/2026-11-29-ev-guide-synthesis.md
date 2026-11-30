---
titulo: "Guía del auto eléctrico en Uruguay: síntesis"
tipo: investigacion
area: datos
tags: [business, investigacion]
actualizado: 2026-11-29
responsable: Andrés
relacionados:
  - "[[2026-11-29-ev-guide-official]]"
  - "[[2026-11-29-ev-guide-data]]"
  - "[[2026-11-29-ev-guide-practice]]"
  - "[[2026-11-25-vehicles-synthesis]]"
  - "[[2026-11-25-energy-synthesis]]"
  - "[[current-values]]"
  - "[[sources]]"
---

# Guía del auto eléctrico en Uruguay: síntesis

Datos para el MVP nivel 1 (issue #17). Hay **precio y batería** de unos 300 eléctricos en una sola lista de prensa (Autoblog), pero
**ninguna fuente uruguaya publica autonomía ni consumo** por modelo, y casi ninguna marca publica precios en su sitio.
La batería dura más que su garantía (8 años o 150.000-160.000 km en la mayoría de las marcas). Cargar en casa es lo más barato; la instalación
ronda USD 300 en materiales según usuarios, sin precio oficial de wallbox ni de electricista. Los puntos de carga no tienen un listado abierto.

Notas de los investigadores: [[2026-11-29-ev-guide-official]] · [[2026-11-29-ev-guide-data]] · [[2026-11-29-ev-guide-practice]]

## Lo que coincide

| Dato | Valor | Fuente y fecha | Estado |
| --- | --- | --- | --- |
| UTE Triple Horario | Valle 2,443 · llano 5,172 · punta 12,034 UYU/kWh; potencia 83,2 UYU/kW; fijo 488 UYU/mes | Decreto 339/2025, vigente desde 1/1/2026 [4] | verificado (IVA sin confirmar) |
| Garantía típica de batería | 80 % de capacidad por 8 años o 160.000 km | MIEM, 2023 [5] | secundario |
| Garantía BYD | 8 años o 150.000 km | Lista de Autoblog [1] | secundario (ver contradicciones) |
| Precios BYD de la base | Seagull EV300 18.990, EV380 20.990, Surf 22.990, Yuan Pro GSi Plus 29.990 USD | Autoblog, julio y noviembre de 2026 [1] | secundario: coinciden |
| Precios nuevos en la lista | Yuan Pro GS 27.990 · Dongfeng Nammi 330 18.990 · Chevrolet Spark EUV 21.990 · Tesla Model 3 RWD 34.890 · Kia EV3 39.990 · Fiat 600e 37.990 USD | Autoblog [1] | secundario, por revisar la fecha de la lista |
| Service BYD | USD 130 (20.000 km) · 195 (40.000) · 130 (60.000) · 195 (80.000) · 300-400 (100.000) | Usuarios, datosuruguay.com, ene-may 2026 [11][12] | aproximado |
| Modos de carga en casa | Modo 1 hasta 3,7 kW (emergencia) · modo 2 hasta 7,4 kW · modo 3 enchufe dedicado (recomendado) | MIEM [7] | verificado |
| Norma de instalación | Capítulo XXX del Reglamento de Baja Tensión (ICVE); el trámite con UTE es el de cualquier instalación | UTE [8], MIEM [9] | verificado |
| Aumento de potencia con UTE | Sin costo entre 1,4 y 9 kW monofásico (y 9,5 a 11,5 kW); el resto según la potencia, sin tabla | gub.uy, 23/10/2026 [6] | verificado |
| Instalación en casa (usuarios) | Materiales ≈ USD 300 sin cable ni mano de obra; schuko industrial 16 A instalado ≈ $6.000 | datosuruguay.com, abr 2026 [13] | aproximado (2 casos) |
| Costo real de cargar | Casa con Triple Horario ≈ $900/mes; carga rápida en la calle ≈ $4.000/mes (2.000 km/mes) | datosuruguay.com, abr 2026 [13] | aproximado (1 caso) |
| Degradación | Menos del 4 % de los autos cambió la batería (0,3 % en los de 2022 en adelante); 86-94 % de capacidad a 150.000 km | Recurrent [14], Aviloo [15], fuera de Uruguay | referencia externa |

## Contradicciones

- **Fecha de la lista de Autoblog:** la página dice "actualización 30/11/2026", posterior a hoy; un buscador la mostraba con fecha 5/7/2026 y la base la tenía al 20/11/2026. No se puede fijar su vigencia sin revisarla a mano.
- **Garantía de batería BYD:** 8 años o 150.000 km (lista de Autoblog) frente a 8 años o 500.000 km (SADAR y la comunidad, citando un anuncio mundial de BYD de abril de 2026). Ninguna de las dos se vio en una fuente del fabricante.
- **Cuántos puntos de carga hay:** más de 300 de UTE (MIEM, 2023) · 400 de UTE y 100 privados (Montevideo Portal, oct. 2025) · 118 terminales (Electromaps, ene. 2026). Cuentan cosas distintas en fechas distintas.
- **Suba de la carga pública:** URSEA registra una propuesta de +9 % para particulares (24/12/2025) [3]; la prensa habla de +5 %. Los montos de la base (10,4 y 11,8 UYU/kWh) no se pudieron revalidar: el portal de UTE dio 403.
- **Autonomía:** solo BYD publica una cifra ("hasta 380 km" el Seagull, sin decir el ciclo). Los usuarios reportan 270-330 km reales con el Seagull. Otras marcas usan WLTP, NEDC o CLTC, que no son comparables.

## Lo que falta

- **Autonomía, ciclo de homologación y consumo** de cada modelo: no están en ninguna fuente uruguaya abierta.
- **Si las tarifas residenciales del decreto incluyen IVA.**
- **Listado de puntos de carga** con ubicación, tipo y potencia: el mapa del MIEM es interactivo y no se puede descargar; no hay dataset abierto.
- **Tarifas de los operadores privados** de carga (son libres y no se publican en un solo lugar).
- **Precio de wallbox de 7 kW y de cargador portátil** en Uruguay (Mercado Libre y Desertcart dieron 403), y **presupuestos de electricistas**.
- **Costo del aumento de potencia** por encima de 9 kW y cuándo pide firma instaladora.
- **Service de otras marcas** que no sean BYD.
- **Costo de reemplazo de batería** en Uruguay: solo hay un testimonio (≈ USD 4.000 para un Dolphin) y precios en euros de Europa.
- **Edificios y cocheras compartidas:** sin datos.
- Programas vigentes: el Plan Movilidad Eléctrica de UTE venció el 31/12/2023 y el beneficio para cargadores públicos, en diciembre de 2025. El "Plan Redondo" y el cargador portátil del Gobierno no se encontraron en fuentes oficiales.

## Propuestas para la base (no aplicadas)

1. En [[current-values]]:
   - Agregar la tabla completa de Triple Horario (llano, punta, cargo por potencia y cargo fijo) con fuente en el decreto 339/2025, IVA `pendiente`.
   - Pasar los precios de carga pública (10,4 y 11,8 UYU/kWh) a `por-revalidar` hasta abrir el portal de UTE.
   - Agregar los precios nuevos de la lista de Autoblog como `secundario`, **solo después de revisar su fecha**.
   - `precio_cargador_domiciliario`: dejarlo `pendiente`; agregar como `aproximado` la instalación ≈ USD 300 en materiales y ≈ $6.000 con schuko 16 A.
   - `mantenimiento_anual_ev`: cargar la tabla de service BYD por km como `aproximado`.
2. En [[sources]]: decreto 339/2025 (IMPO), trámite de potencia de UTE (gub.uy), páginas de carga, mantenimiento y normativa del MIEM, lista 0 km de Autoblog y las tres páginas de experiencias de datosuruguay.com.
3. Para la SPEC del issue #17:
   - Mostrar la autonomía como "según la marca" con su ciclo, o como `pendiente`, porque no hay fuente uruguaya.
   - El mapa de puntos de carga necesita una fuente de datos que hoy no existe abierta: hay que decidir si se pide a UTE, se usa un tercero (Electromaps, Plugshare) o se carga a mano.
4. Para el issue #16 (scraping): la lista de Autoblog es la única fuente con todo el catálogo, pero no es oficial y su fecha no es confiable; el portal de UTE bloquea lecturas automáticas (403).

## Fuentes

| # | Fuente | Qué respalda |
| --- | --- | --- |
| 1 | [Autoblog Uruguay: precios vigentes 0 km](https://www.autoblog.com.uy/p/precios-0km.html) | Precio USD, kWh y garantía de unos 300 eléctricos; sin autonomía |
| 2 | [Renault Uruguay](https://www.renault.com.uy/) | Kangoo E-Tech desde USD 44.900 |
| 3 | [URSEA: ajuste tarifario UTE enero 2026 (PDF)](https://www.gub.uy/unidad-reguladora-servicios-energia-agua/sites/unidad-reguladora-servicios-energia-agua/files/documentos/publicaciones/Ajuste%20tarifario%20UTE%20con%20vigencia%20al%201%C2%B0%20de%20Enero%202026.pdf) | Propuesta de +9 % en la carga de particulares |
| 4 | [IMPO: decreto 339/2025](https://www.impo.com.uy/bases/decretos/339-2025) | Tarifas residenciales de UTE 2026 |
| 5 | [MIEM: mantenimiento de vehículos eléctricos](https://www.gub.uy/ministerio-industria-energia-mineria/politicas-y-gestion/mantenimiento-vehiculos-electricos) | Garantía típica de batería; service sin cifras |
| 6 | [gub.uy: aumento o reducción de potencia contratada (UTE)](https://www.gub.uy/tramites/aumento-reduccion-potencia-contratada-ute) | Trámite y tramos sin costo |
| 7 | [MIEM: carga de vehículos eléctricos](https://www.gub.uy/ministerio-industria-energia-mineria/politicas-y-gestion/carga-vehiculos-electricos) | Modos de carga y potencias |
| 8 | [UTE: instalaciones para la carga de VE en edificios (PDF)](https://portal.ute.com.uy/sites/default/files/files-cuerpo-paginas/Art%C3%ADculo%20-%20Instalaciones%20para%20la%20carga%20de%20VE%20en%20edificios%20%28002%29.pdf) | Capítulo XXX del Reglamento de Baja Tensión |
| 9 | [MIEM: normativa técnica de sistemas de conexión](https://www.gub.uy/ministerio-industria-energia-mineria/politicas-y-gestion/normativa-tecnica) | Normas UNIT y resolución MIEM 1809/23 |
| 10 | [MIEM: precios y red de carga](https://www.gub.uy/ministerio-industria-energia-mineria/politicas-y-gestion/precios-red-carga) | Más de 300 puntos de UTE; precios privados libres; mapa sin descarga |
| 11 | [datosuruguay.com: mantenimiento y fallas BYD, página 8](https://datosuruguay.com/autos-electricos/byd/experiencias/mantenimiento-y-fallas?page=8) | Service BYD; batería de repuesto ≈ USD 4.000 |
| 12 | [datosuruguay.com: mantenimiento y fallas BYD, página 2](https://datosuruguay.com/autos-electricos/byd/experiencias/mantenimiento-y-fallas?page=2) | Service BYD por km y por taller |
| 13 | [datosuruguay.com: carga BYD, página 4](https://datosuruguay.com/autos-electricos/byd/experiencias/carga?page=4) | Instalación en casa, gasto mensual, fallas de cargadores |
| 14 | [Híbridos y Eléctricos: estudio de Recurrent](https://www.hibridosyelectricos.com/coches/analisis-mas-30000-coches-electricos-revela-menos-4-ha-tenido-cambiar-bateria-original-segun-estudio_83555_102.html) | Reemplazos de batería por generación |
| 15 | [Emol: estudio de Aviloo](https://www.emol.com/noticias/Autos/2026/09/15/1211574/estudio-duracion-baterias-autos-electricos.html) | Capacidad retenida a 150.000 km |
| 16 | [El Observador: puntos de recarga en Uruguay](https://www.elobservador.com.uy/lifestyle/donde-estan-los-puntos-recarga-vehiculos-electricos-uruguay-n6030642) | 118 terminales (Electromaps) |
| 17 | [Montevideo Portal: nuevos cargadores de UTE en el este](https://www.montevideo.com.uy/Noticias/UTE-instala-nuevos-cargadores-de-autos-electricos-en-el-este-donde-y-cuanto-cuesta-cargar-uc940598) | 400 de UTE y 100 privados |
| 18 | [datosuruguay.com: batería BYD](https://datosuruguay.com/autos-electricos/byd/experiencias/bateria) | Degradación observada y reclamos |

El resto de las fuentes está en cada nota de investigador.

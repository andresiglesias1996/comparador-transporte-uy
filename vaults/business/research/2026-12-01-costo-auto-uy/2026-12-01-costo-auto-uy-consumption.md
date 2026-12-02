---
titulo: "Costo total mensual del auto en Uruguay: consumo de los autos típicos"
tipo: investigacion
area: negocio
tags: [negocio, investigacion]
actualizado: 2026-12-01
responsable: agente investigador
relacionados:
  - "[[2026-12-01-costo-auto-uy-synthesis]]"
---

# Costo total mensual del auto en Uruguay: consumo de los autos típicos

El consumo homologado de los dos autos típicos no quedó verificado en fuente oficial uruguaya. Del BYD Seagull hay cifras de prensa uruguaya de mixto de 9,4 kWh/100 km (EV300) y 9,6 kWh/100 km (EV380), sin ciclo indicado [1]. Del Chevrolet Onix no hay dato uruguayo (el registro de URSEA no muestra los modelos [2][3]). Se usa como provisorio el de
Brasil (PBEV 2026, INMETRO): 13,7 km/l en ciudad y 17,7 km/l en ruta con gasolina para la versión manual [7], `por-revalidar`.

## Hallazgos

- BYD Seagull EV300 GLi: batería de 30,08 kWh, autonomía de 300 km en CLTC y consumo mixto de 9,4 kWh/100 km. El ciclo del consumo no se indica. Dato de prensa uruguaya, `secundario`, fecha de la nota 2024-10-16. [1]
- BYD Seagull EV380 GSI: batería de 38,00 kWh, autonomía de 380 km en CLTC y consumo mixto de 9,6 kWh/100 km. La misma nota dice 400 km en la parte mecánica (ver Contradicciones). Ciclo del consumo sin indicar. `secundario`. [1]
- BYD Seagull (versiones 2024 de China, CLTC): 30,1 kWh con 305 km y 38,9 kWh con 405 km, ambas con 9,6 kWh/100 km. El ciclo del consumo no se indica. Dato de otro país, `secundario`, fuera del alcance (ver Limitaciones). [4]
- BYD Seagull Surf (no es la versión EV300/EV380): batería LFP de 43,2 kWh, 380 km en NEDC y 322 km en WLTP, consumo mixto WLTP de 15,6 kWh/100 km. Dato de prensa uruguaya, `secundario`, fecha de la nota 2025-09-25. [5]
- Etiquetado URSEA, fechas vigentes de la obligación: etapa voluntaria desde el 28/3/2023; combustión interna obligatoria desde el 28/9/2024; híbridos desde el 28/3/2025; eléctricos puros desde el 28/9/2025. `verificado` (página de URSEA actualizada el 17/03/2026). [2]
- Registro de etiquetado: importadores y fabricantes deben registrar el etiquetado ante URSEA antes de importar o comercializar (Res. URSEA 594/024). Desde el 28/9/2025 el registro es obligatorio para las tres fases. `verificado`. [2]
- La etiqueta informa rendimiento estandarizado en ciudad, carretera y mixto según la norma UNIT 1130:2020, en km/l o km/kWh, además de CO2. `verificado`. [2][3]
- Chevrolet Onix 1.0 aspirado (Uruguay): 78 cv, manual de seis relaciones, tanque de 44 litros. La nota no trae consumo. `secundario`, fecha 2023-05-02. [6]
- Chevrolet Onix 1.0 aspirado: consumo homologado en Uruguay, `pendiente`. No se encontró en URSEA ni en la ficha de GM Uruguay.
- Chevrolet Onix 1.0 Turbo (Uruguay): consumo homologado `pendiente`. La nota de lanzamiento no trae datos de esta versión. [6]
- **Chevrolet Onix (Brasil, PBEV 2026 de INMETRO, actualización del 27/02/2026; dato de otro país).** Se leyó la tabla con
  `pdftotext`. Los valores son en km/l con gasolina, medidos con la norma ABNT NBR 7024 y ajustados a condiciones reales [7]:
  - Versión manual de 6 marchas (MT): ciudad 13,7 km/l (7,3 L/100 km) y ruta 17,7 km/l (5,6 L/100 km), con 1,38 MJ/km.
    Coincide con lo que publica Revista Carro (2025-10-13) para el Onix 1.0 aspirado manual de 82 cv [8].
  - Versiones 1.0 Turbo automáticas de 6 marchas (LTZ y Premier): ciudad 12,1 km/l (8,3 L/100 km) y ruta 15,3 km/l (6,5 L/100 km).
  - Estado: `por-revalidar`, porque es un dato de Brasil (donde se fabrica el Onix) que se usa como provisorio con el OK de la
    persona (2026-12-01) hasta tener el de URSEA.

## Contradicciones o dudas

- **Autonomía del EV380.** La nota de Autoblog Uruguay (2024-10-16) dice 380 km en CLTC en la ficha y 400 km en la parte mecánica. Se registran ambos, sin elegir. [1]
- **Ciclo del consumo del Seagull.** Las cifras de 9,4 y 9,6 kWh/100 km se presentan como "consumo mixto" sin decir si son CLTC, NEDC o WLTP. No se puede comparar con el WLTP del Surf (15,6 kWh/100 km) sin esa aclaración. [1][5]
- **Dato de consumo del Seagull en otras fuentes.** Una búsqueda devolvió una ficha de BYD Ecuador con 9,4 y 9,6 kWh/100 km y un consumo de 9,14 kWh/100 km en EVKX para la versión de 38 kWh. Ninguna de las dos páginas se pudo abrir (ver Limitaciones), así que no se toman como dato verificado.
- **Onix Brasil.** Los resultados de búsqueda traen cifras distintas para la misma versión (por ejemplo, 11,3 y 13,8 km/l en
  ciudad con gasolina). Se toma la tabla oficial [7]. Al extraer el texto del PDF, la fila MT aparece bajo "ONIX PLUS" y con motor
  "1.0T", mientras que la prensa la atribuye al Onix hatch 1.0 aspirado. Puede ser un corrimiento de las filas al extraer el texto:
  queda por confirmar.
- **Motor Uruguay vs Brasil.** El Onix 1.0 aspirado de Uruguay es de 78 cv [6] y el de Brasil, de 82 cv [8]. No se sabe si el
  consumo es el mismo.

## Limitaciones

- **Base de modelos de URSEA:** la página del registro (http://ursea.gub.uy/URSEA-web/pages/etiquetadoVehicular/productosEtiquetadoVehicular.xhtml) es un buscador con filtros vacíos (tipo de producto, marca, modelo, empresa, número de registro). No trae datos por modelo en el contenido leído. No aparecen BYD ni Chevrolet en lo que se pudo leer. Consultar el buscador en el sitio, o pedirle la información a URSEA (08008773, lunes a viernes de 10:00 a 15:00). [3]
- **Ficha oficial de BYD Uruguay o de BYD Ecuador:** el PDF de BYD Ecuador (bydauto.ec) devolvió error 404. No se encontró ficha oficial de BYD Uruguay abierta.
- **EVKX (38 kWh, 9,14 kWh/100 km, CLTC):** el sitio devolvió error 403. Sin verificar.
- **INMETRO/PBEV:** el PDF se leyó con `pdftotext -layout`. La tabla es de Brasil y es una copia publicada en ndmais.com.br, no
  el sitio de INMETRO.
- **Datos de otros países:** las cifras de China (CarNewsChina) y de Brasil (INMETRO) son referencia externa. No se usan para el cálculo del proyecto.
- **Fuera de alcance:** precios, usados y mantenimiento no se cubrieron en este ángulo.

## Fuentes

| # | Fuente | Qué respalda | Fecha del dato | Consultada |
| --- | --- | --- | --- | --- |
| 1 | [Autoblog Uruguay: Lanzamiento BYD Seagull MY2025](https://www.autoblog.com.uy/2024/10/lanzamiento-byd-seagull-my2025.html) | Seagull EV300 (30,08 kWh, 300 km CLTC, 9,4 kWh/100 km) y EV380 (38,00 kWh, 380 km CLTC, 9,6 kWh/100 km), ciclo no indicado | 2024-10 | 2026-12-01 |
| 2 | [URSEA: Etiquetado vehicular](https://www.gub.uy/unidad-reguladora-servicios-energia-agua/politicas-y-gestion/etiquetado-vehicular) | Fechas de obligatoriedad por fase, registro, norma UNIT 1130:2020 y unidades de la etiqueta | Página actualizada 2026-03-17 | 2026-12-01 |
| 3 | [URSEA: Buscador de eficiencia energética de vehículos (listado del registro)](http://ursea.gub.uy/URSEA-web/pages/etiquetadoVehicular/productosEtiquetadoVehicular.xhtml) | Sin datos por modelo en el contenido leído; filtros vacíos | Sin fecha | 2026-12-01 |
| 4 | [CarNewsChina: BYD Seagull 2024 (parámetros)](https://data.carnewschina.com/byd/byd-seagull/2024/params) | Versiones 2024 de China: 30,1 kWh/305 km y 38,9 kWh/405 km (CLTC), 9,6 kWh/100 km | 2024 (China) | 2026-12-01 |
| 5 | [Autoblog Uruguay: Lanzamiento BYD Seagull Surf](https://www.autoblog.com.uy/2025/09/lanzamiento-byd-seagull-surf.html) | Surf: 43,2 kWh LFP, 380 km NEDC / 322 km WLTP, 15,6 kWh/100 km WLTP mixto | 2025-09-25 | 2026-12-01 |
| 6 | [Autoblog Uruguay: Lanzamiento Chevrolet Onix y Onix Plus 1.0](https://www.autoblog.com.uy/2023/05/lanzamiento-chevrolet-onix-y-onix-plus.html) | Onix 1.0 aspirado: 78 cv, manual 6 vel., tanque 44 l; sin dato de consumo | 2023-05-02 | 2026-12-01 |
| 7 | [Tabla PBEV 2026 (INMETRO, copia en ndmais.com.br)](https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf) | Onix MT: 13,7 / 17,7 km/l y Onix 1.0T AT: 12,1 / 15,3 km/l con gasolina (ciudad / ruta) | 2026-02-27 (tabla PBEV 2026) | 2026-12-01 |
| 8 | [Revista Carro: Onix 2026 segue como carro mais econômico do Brasil](https://revistacarro.com.br/onix-2026-segue-como-carro-mais-economico-do-brasil-veja-lista-do-inmetro/) | Onix 1.0 aspirado manual de 82 cv: 13,7 / 17,7 km/l con gasolina (cita el PBEV 2025) | 2025-10-13 | 2026-12-01 |

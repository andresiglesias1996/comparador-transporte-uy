---
titulo: Fuentes de datos
tipo: fuente
area: datos
tags: [negocio, fuente]
actualizado: 2026-11-25
responsable: Andrés
relacionados:
  - "[[valores-actuales]]"
  - "[[factores]]"
  - "[[2026-11-25-energia-sintesis]]"
  - "[[2026-11-25-gastos-impuestos-sintesis]]"
  - "[[2026-11-25-omnibus-sintesis]]"
  - "[[2026-11-25-vehiculos-sintesis]]"
---

# Fuentes de datos

De dónde sale cada dato que usa el cálculo, en Uruguay. Las fuentes con ID (`F-xx`) fueron abiertas y verificadas
en las investigaciones del 2026-11-25; cada valor de [[valores-actuales]] cita una de ellas.

## Fuentes verificadas

| ID | Dato | Fuente | Cambia | Última revisión |
| --- | --- | --- | --- | --- |
| F-01 | Precio de la nafta Súper | [MIEM: precios de combustibles (comunicado mensual)](https://www.gub.uy/ministerio-industria-energia-mineria/comunicacion/noticias/precios-combustibles-se-mantienen-sin-cambios-noviembre) | Mensual | 2026-11-25 |
| F-02 | PVP de referencia (Súper y Premium) | [URSEA: precios de venta al público de referencia](https://www.gub.uy/unidad-reguladora-servicios-energia-agua/comunicacion/publicaciones/precios-venta-publico-referencia-para-gasolinas-gasoil-50-s-pmit-2) | Mensual | 2026-11-25 |
| F-03 | Tarifas residenciales de UTE | [IMPO: decreto 339/2025](https://www.impo.com.uy/bases/decretos/339-2025) | Anual | 2026-11-25 |
| F-04 | Carga pública de UTE | [UTE: precios de carga en la vía pública](https://www.ute.com.uy/nuevos-precios-de-carga-en-la-viapublica) | Variable | 2026-11-25 |
| F-05 | IMESI de eléctricos (desde 2027) | [IMPO: decreto 147/2026](https://www.impo.com.uy/bases/decretos-originales/147-2026) | Ocasional | 2026-11-25 |
| F-06 | Patente | [Congreso de Intendentes: texto ordenado del SUCIVE 2026](https://www.gub.uy/congreso-intendentes/comunicacion/publicaciones/texto-ordenado-del-sucive-2026) | Anual | 2026-11-25 |
| F-07 | Peajes | [IMPO: decreto 121/2026](https://impo.com.uy/bases/decretos/121-2026) | Anual | 2026-11-25 |
| F-08 | Seguros (SOA y todo riesgo) | [cuantomecuesta.com: seguro automotor](https://cuantomecuesta.com/uy/seguro-automotor/) | Variable | 2026-11-25 |
| F-09 | Garaje en Montevideo | [InfoCasas: garajes en alquiler](https://www.infocasas.com.uy/alquiler/garaje-o-cocheras/montevideo/baratos) | Variable | 2026-11-25 |
| F-10 | Boleto STM (Montevideo) | [Intendencia de Montevideo: tarifas del transporte urbano](https://montevideo.gub.uy/tipo/area-tematica/sistema-de-transporte-metropolitano/tarifas-del-transporte-colectivo-urbano) | Anual | 2026-11-25 |
| F-11 | Boleto suburbano | [MTOP: valores del boleto suburbano](https://www.gub.uy/ministerio-transporte-obras-publicas/comunicacion/comunicados/nuevos-valores-del-boleto-para-transporte-suburbano) | Semestral | 2026-11-25 |
| F-12 | Precios de autos eléctricos BYD | [Autoblog: lanzamiento BYD Yuan Pro DM-i (precios)](https://www.autoblog.com.uy/2026/07/lanzamiento-byd-yuan-pro-dm-i-los.html) | Mensual | 2026-11-25 |
| F-13 | Lista general de precios 0 km y garantías | [Autoblog: precios vigentes 0 km](https://www.autoblog.com.uy/p/precios-0km.html) | Mensual | 2026-11-25 |
| F-14 | Velocidad comercial del ómnibus | [El Observador: velocidad de los ómnibus](https://www.elobservador.com.uy/nacional/velocidad-los-omnibus-brt-18-julio-sera-semejante-la-actual-12-y-18-kmh-segun-informe-encomendado-el-gobierno-n6057644) | Ocasional | 2026-11-25 |
| F-15 | Días de lluvia | [INE: días con precipitación](https://www.gub.uy/instituto-nacional-estadistica/comunicacion/publicaciones/anuario-estadistico-nacional-2025-vol-102/12-clima/124-total-dias) | Anual | 2026-11-25 |
| F-17 | Serie histórica del boleto STM | [DatosUruguay: precio del boleto](https://datosuruguay.com/boleto) | Anual | 2026-11-25 |
| F-16 | Estacionamiento tarifado | [Montevideo Portal: tarifado en Carrasco, Pocitos y Punta Carretas](https://www.montevideo.com.uy/Noticias/IM-estudia-si-aplicar-tarifado-en-Carrasco-Pocitos-y-Punta-Carretas-quienes-lo-pagarian-uc944750) | Ocasional | 2026-11-25 |

## Sin fuente verificada todavía

| Dato | Fuente candidata |
| --- | --- |
| Precio de usados por año y modelo | Portales de venta de usados (bloquearon el acceso automático) |
| Depreciación anual | Sin fuente uruguaya |
| Precios de motos, bicis, bicis eléctricas y monopatines | Comercios uruguayos |
| IMESI de autos a nafta y motos, IVA y aranceles | DGI e IMPO |
| Costo del cargador domiciliario e instalación | Instaladoras y UTE |
| Mantenimiento anual por tipo de vehículo | Talleres e importadores |

## Reglas

- Cada valor en [[valores-actuales]] cita un ID de esta tabla.
- Si una fuente cambia de URL o deja de existir, marcarla y avisar.
- Nunca usar como fuente un snippet de buscador: abrir la página.

## Relacionado en la vault técnica

- [actualizar-valores (tecnica)](obsidian://open?vault=tecnica&file=agentes%2Fplaybooks%2Factualizar-valores)

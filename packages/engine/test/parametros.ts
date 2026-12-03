import type { Parametros } from '../src/costos'

/** Los valores de la SPEC-001 como parámetros fijos: el motor no lee @ctu/data, así que sus tests no se rompen si cambia un precio. */
export const P: Parametros = {
  dolar: 40.188,
  real: 7.25,
  iva: 1.22,
  kwhSimple: 8.452,
  kwhDobleFueraPunta: 4.771,
  kwhPublica: 10.4,
  cargoBasePublica: 54.8,
  naftaLitro: 90.45,
  seguroAnual: 16625,
  aniosTenencia: 5,
}

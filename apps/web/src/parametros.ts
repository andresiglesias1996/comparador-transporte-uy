import type { AutoMotor, MantenimientoMotor, Parametros } from '@ctu/engine'
import { ANIOS_TENENCIA, VALORES, type Auto, type IdValor, type Valor } from '@ctu/data'

// Un valor `pendiente` no tiene número: la web lo trata como un dato que falta y no calcula con él.
function numero(id: IdValor): number {
  const v = VALORES[id].valor
  if (v === null) throw new Error(`Falta el dato: ${VALORES[id].descripcion}`)
  return v
}

export function parametrosDesdeDatos(): Parametros {
  return {
    dolar: numero('dolar'),
    real: numero('real'),
    iva: numero('iva'),
    kwhSimple: numero('ute-simple-kwh'),
    kwhDobleFueraPunta: numero('ute-doble-fuera-punta-kwh'),
    kwhPublica: numero('ute-publica-ac-kwh'),
    cargoBasePublica: numero('ute-publica-ac-cargo-base'),
    naftaLitro: numero('nafta-super-litro'),
    seguroAnual: numero('seguro-anual'),
    aniosTenencia: ANIOS_TENENCIA,
  }
}

function mantenimientoDe(auto: Auto, faltan: string[]): MantenimientoMotor | null {
  const m = auto.mantenimiento
  if (!('monto' in m)) {
    faltan.push(m.descripcion)
    return null
  }
  if (m.monto.valor === null) {
    faltan.push(m.monto.descripcion)
    return null
  }
  const cotizacion = VALORES[m.moneda === 'USD' ? 'dolar' : 'real'].valor
  if (cotizacion === null) {
    faltan.push(VALORES[m.moneda === 'USD' ? 'dolar' : 'real'].descripcion)
    return null
  }
  return { monto: m.monto.valor, cadaKm: m.cadaKm, cotizacion }
}

export function autoMotor(auto: Auto): AutoMotor | { faltan: string[] } {
  const faltan: string[] = []
  const pedir = (v: Valor): number => {
    if (v.valor === null) faltan.push(v.descripcion)
    return v.valor ?? 0
  }
  const pedirId = (id: IdValor): number => pedir(VALORES[id])

  const precioUsd = pedir(auto.precioUsd)
  const alicuota = pedirId(auto.alicuotaPatente)
  const tasa = pedirId(auto.tasaDepreciacion)
  const mantenimiento = mantenimientoDe(auto, faltan)

  if (auto.tipo === 'electrico') {
    const consumoKwh100 = pedir(auto.consumoKwh100)
    const bateriaKwh = pedir(auto.bateriaKwh)
    const autonomiaKm = pedir(auto.autonomiaKm)
    if (faltan.length > 0 || mantenimiento === null) return { faltan }
    return {
      id: auto.id,
      tipo: 'electrico',
      precioUsd,
      consumoKwh100,
      bateriaKwh,
      autonomiaKm,
      mantenimiento,
      alicuota,
      tasa,
    }
  }

  const kmPorLitroCiudad = pedir(auto.kmPorLitroCiudad)
  const kmPorLitroRuta = pedir(auto.kmPorLitroRuta)
  if (faltan.length > 0 || mantenimiento === null) return { faltan }
  return {
    id: auto.id,
    tipo: 'nafta',
    precioUsd,
    kmPorLitroCiudad,
    kmPorLitroRuta,
    mantenimiento,
    alicuota,
    tasa,
  }
}

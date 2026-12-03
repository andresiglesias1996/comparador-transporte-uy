import type { KmMes } from './recorridos'

export type LugarCarga = 'casa-simple' | 'casa-doble' | 'publica'
export type Componente = 'energia' | 'mantenimiento' | 'patente' | 'seguro' | 'depreciacion'

export interface Parametros {
  dolar: number
  real: number
  iva: number
  kwhSimple: number
  kwhDobleFueraPunta: number
  kwhPublica: number
  cargoBasePublica: number
  naftaLitro: number
  seguroAnual: number
  aniosTenencia: number
}

export interface MantenimientoMotor {
  monto: number
  cadaKm: number
  cotizacion: number
}

export type AutoMotor =
  | {
      id: string
      tipo: 'electrico'
      precioUsd: number
      consumoKwh100: number
      bateriaKwh: number
      autonomiaKm: number
      mantenimiento: MantenimientoMotor
      alicuota: number
      tasa: number
    }
  | {
      id: string
      tipo: 'nafta'
      precioUsd: number
      kmPorLitroCiudad: number
      kmPorLitroRuta: number
      mantenimiento: MantenimientoMotor
      alicuota: number
      tasa: number
    }

export interface CostoAuto {
  auto: string
  componentes: Record<Componente, number>
  total: number
}

const MESES_POR_ANIO = 12

// R-02
export function energiaElectrico(
  kwhMes: number,
  lugar: LugarCarga,
  bateriaKwh: number,
  p: Parametros,
): number {
  switch (lugar) {
    case 'casa-simple':
      return kwhMes * p.kwhSimple * p.iva
    case 'casa-doble':
      return kwhMes * p.kwhDobleFueraPunta * p.iva
    case 'publica':
      // Una carga por cada batería llena: el cargo base se paga por carga.
      return kwhMes * p.kwhPublica + (kwhMes / bateriaKwh) * p.cargoBasePublica
  }
}

// R-03
export function costoNafta(
  km: KmMes,
  kmPorLitroCiudad: number,
  kmPorLitroRuta: number,
  p: Parametros,
): number {
  const litrosMes = km.ciudad / kmPorLitroCiudad + km.ruta / kmPorLitroRuta
  return litrosMes * p.naftaLitro
}

// R-04
export function mantenimiento(kmTotal: number, m: MantenimientoMotor): number {
  return ((kmTotal * m.monto) / m.cadaKm) * m.cotizacion
}

// R-05: la alícuota se aplica sobre el precio sin IVA.
export function patente(precioUsd: number, alicuota: number, p: Parametros): number {
  return ((precioUsd / p.iva) * alicuota * p.dolar) / MESES_POR_ANIO
}

// R-06
export function seguro(p: Parametros): number {
  return p.seguroAnual / MESES_POR_ANIO
}

// R-07: caída anual compuesta repartida en los meses de tenencia.
export function depreciacion(precioUsd: number, tasa: number, p: Parametros): number {
  const mesesTenencia = p.aniosTenencia * MESES_POR_ANIO
  return ((precioUsd * (1 - (1 - tasa) ** p.aniosTenencia)) / mesesTenencia) * p.dolar
}

// R-08
export function costoAuto(auto: AutoMotor, km: KmMes, lugar: LugarCarga, p: Parametros): CostoAuto {
  const energia =
    auto.tipo === 'electrico'
      ? energiaElectrico((km.total * auto.consumoKwh100) / 100, lugar, auto.bateriaKwh, p)
      : costoNafta(km, auto.kmPorLitroCiudad, auto.kmPorLitroRuta, p)
  const componentes: Record<Componente, number> = {
    energia,
    mantenimiento: mantenimiento(km.total, auto.mantenimiento),
    patente: patente(auto.precioUsd, auto.alicuota, p),
    seguro: seguro(p),
    depreciacion: depreciacion(auto.precioUsd, auto.tasa, p),
  }
  const total =
    componentes.energia +
    componentes.mantenimiento +
    componentes.patente +
    componentes.seguro +
    componentes.depreciacion
  return { auto: auto.id, componentes, total }
}

// R-10
export function llegaSinCargar(kmDiaMax: number, autonomiaKm: number): boolean {
  return kmDiaMax <= autonomiaKm
}

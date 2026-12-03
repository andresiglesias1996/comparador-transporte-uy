/* eslint-disable @typescript-eslint/no-unused-vars -- esqueleto: los parámetros se usan al implementar */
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

export function energiaElectrico(
  _kwhMes: number,
  _lugar: LugarCarga,
  _bateriaKwh: number,
  _p: Parametros,
): number {
  throw new Error('no implementado')
}

export function costoNafta(
  _km: KmMes,
  _kmPorLitroCiudad: number,
  _kmPorLitroRuta: number,
  _p: Parametros,
): number {
  throw new Error('no implementado')
}

export function mantenimiento(_kmTotal: number, _m: MantenimientoMotor): number {
  throw new Error('no implementado')
}

export function patente(_precioUsd: number, _alicuota: number, _p: Parametros): number {
  throw new Error('no implementado')
}

export function seguro(_p: Parametros): number {
  throw new Error('no implementado')
}

export function depreciacion(_precioUsd: number, _tasa: number, _p: Parametros): number {
  throw new Error('no implementado')
}

export function costoAuto(
  _auto: AutoMotor,
  _km: KmMes,
  _lugar: LugarCarga,
  _p: Parametros,
): CostoAuto {
  throw new Error('no implementado')
}

export function llegaSinCargar(_kmDiaMax: number, _autonomiaKm: number): boolean {
  throw new Error('no implementado')
}

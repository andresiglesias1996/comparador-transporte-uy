import type { IdValor, Valor } from './valores'

export type IdAuto =
  | 'byd-seagull-ev300'
  | 'byd-yuan-pro-gs'
  | 'dongfeng-nammi-330'
  | 'chevrolet-onix-lt'
  | 'hyundai-hb20-comfort'
  | 'renault-kwid-evolution'
  | 'chevrolet-onix-usado'

interface AutoBase {
  id: IdAuto
  nombre: string
  condicion: '0km' | 'usado'
  precioUsd: Valor
  mantenimiento: { monto: Valor; cadaKm: number; moneda: 'USD' | 'BRL' } | Valor
  alicuotaPatente: IdValor
  tasaDepreciacion: IdValor
}

export interface AutoElectrico extends AutoBase {
  tipo: 'electrico'
  bateriaKwh: Valor
  consumoKwh100: Valor
  autonomiaKm: Valor & { ciclo: 'CLTC' | 'NEDC' | 'WLTP' }
}

export interface AutoNafta extends AutoBase {
  tipo: 'nafta'
  kmPorLitroCiudad: Valor
  kmPorLitroRuta: Valor
}

export type Auto = AutoElectrico | AutoNafta

export const CATALOGO: readonly Auto[] = []
export const ANIOS_TENENCIA = 5

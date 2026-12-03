/* eslint-disable @typescript-eslint/no-unused-vars -- esqueleto: los parámetros se usan al implementar */
export interface Recorrido {
  km: number
  idaYVuelta: boolean
  vecesPorSemana: number
  tipo: 'ciudad' | 'ruta'
}
export interface KmMes {
  ciudad: number
  ruta: number
  total: number
}
export interface ErrorRecorrido {
  indice: number
  campo: 'km' | 'vecesPorSemana'
  mensaje: string
}

export const SEMANAS_POR_MES = 52 / 12

export function validarRecorridos(_recorridos: readonly Recorrido[]): ErrorRecorrido[] {
  throw new Error('no implementado')
}

export function kmPorMes(_recorridos: readonly Recorrido[]): KmMes {
  throw new Error('no implementado')
}

export function kmDiaMaximo(_recorridos: readonly Recorrido[]): number {
  throw new Error('no implementado')
}

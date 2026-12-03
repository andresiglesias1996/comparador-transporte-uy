/* eslint-disable @typescript-eslint/no-unused-vars -- esqueleto: los parámetros se usan al implementar */
import type { Componente, CostoAuto } from './costos'

export const UMBRAL_PAREJOS = 0.05

export interface Recomendacion {
  ganador: string
  otro: string
  diferenciaMes: number
  diferenciaPorcentaje: number
  parejos: boolean
  componenteQueMasPesa: Componente
}

export function recomendar(_a: CostoAuto, _b: CostoAuto): Recomendacion {
  throw new Error('no implementado')
}

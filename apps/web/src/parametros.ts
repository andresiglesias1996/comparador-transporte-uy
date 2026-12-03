/* eslint-disable @typescript-eslint/no-unused-vars -- esqueleto: los parámetros se usan al implementar */
import type { AutoMotor, Parametros } from '@ctu/engine'
import type { Auto } from '@ctu/data'

export function parametrosDesdeDatos(): Parametros {
  throw new Error('no implementado')
}

export function autoMotor(_auto: Auto): AutoMotor | { faltan: string[] } {
  throw new Error('no implementado')
}

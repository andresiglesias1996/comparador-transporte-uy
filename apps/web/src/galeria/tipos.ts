import type { ComponentType } from 'react'

/**
 * Lo que exporta cada `<Pantalla>.states.ts` como `galeria` para que la galería la muestre:
 * el componente de presentación y un juego de props por estado.
 */
export interface EntradaGaleria<P extends object> {
  titulo: string
  componente: ComponentType<P>
  estados: Record<string, P>
}

export interface ModuloEstados {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- cada pantalla tiene sus propias props
  galeria?: EntradaGaleria<any>
}

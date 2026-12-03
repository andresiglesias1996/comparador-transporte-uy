export type Estado = 'verificado' | 'secundario' | 'aproximado' | 'por-revalidar' | 'pendiente'

export interface Fuente {
  nombre: string
  url: string
  fechaDato: string
  pais: 'UY' | 'BR' | 'AR' | 'CL'
}

export interface Valor {
  descripcion: string
  valor: number | null
  unidad: string
  fuente: Fuente | null
  vigenteDesde: string | null
  vigenteHasta: string | null
  estado: Estado
}

export type IdValor =
  | 'dolar'
  | 'real'
  | 'iva'
  | 'ute-simple-kwh'
  | 'ute-doble-fuera-punta-kwh'
  | 'ute-publica-ac-kwh'
  | 'ute-publica-ac-cargo-base'
  | 'nafta-super-litro'
  | 'patente-electrico-0km'
  | 'patente-nafta-0km'
  | 'patente-nafta-usado'
  | 'seguro-anual'
  | 'depreciacion-0km'
  | 'depreciacion-usado'

export const VALORES = {} as Record<IdValor, Valor & { id: IdValor }>

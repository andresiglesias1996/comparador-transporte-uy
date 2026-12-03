export type IdAuto =
  | 'byd-seagull-ev300'
  | 'byd-yuan-pro-gs'
  | 'dongfeng-nammi-330'
  | 'chevrolet-onix-lt'
  | 'hyundai-hb20-comfort'
  | 'renault-kwid-evolution'
  | 'chevrolet-onix-usado'

export type Estado = 'verificado' | 'secundario' | 'aproximado' | 'por-revalidar' | 'pendiente'
export type Componente = 'energia' | 'mantenimiento' | 'patente' | 'seguro' | 'depreciacion'
export type LugarCarga = 'casa-simple' | 'casa-doble' | 'publica'

export interface AutoCatalogo {
  id: IdAuto
  nombre: string
  tipo: 'electrico' | 'nafta'
  condicion: '0km' | 'usado'
  precioUsd: number
  /** Texto listo: "9,4 kWh/100 km" o "13,7 / 17,7 km/l (ciudad / ruta)". */
  consumo: string
  /** Solo eléctricos: "300 km CLTC". */
  autonomia?: string | undefined
  /** Avisos de datos no verificados, cortos. */
  avisos: string[]
  /** Datos que faltan y que impiden elegirlo. */
  faltan?: string[]
}

export interface RecorridoForm {
  id: string
  km: string
  idaYVuelta: boolean
  vecesPorSemana: string
  tipo: 'ciudad' | 'ruta'
}

export interface ErrorRecorrido {
  recorridoId: string
  campo: 'km' | 'vecesPorSemana'
  mensaje: string
}

export interface FuenteValor {
  etiqueta: string
  valor: string
  /** Nombre de la fuente solo si es un organismo oficial uruguayo. */
  fuente: string | null
  fecha: string
  estado: Estado
}

export interface CostoVista {
  id: IdAuto
  nombre: string
  tipo: 'electrico' | 'nafta'
  precioUsd: number
  componentes: Record<Componente, number>
  /** Estado de cada componente: el peor de sus datos. */
  estados: Record<Componente, Estado>
  total: number
  /** Solo eléctricos. */
  viabilidad?: { llega: boolean; autonomiaKm: number; ciclo: string } | undefined
  fuentes: FuenteValor[]
}

export interface RecomendacionVista {
  ganador: IdAuto
  otro: IdAuto
  diferenciaMes: number
  diferenciaPorcentaje: number
  parejos: boolean
  componenteQueMasPesa: Componente
}

export interface ResultadoVs {
  kmMes: { ciudad: number; ruta: number; total: number }
  kmDiaMax: number
  autos: [CostoVista, CostoVista]
  recomendacion: RecomendacionVista
}

export interface VsAnterior {
  id: string
  a: string
  b: string
}

export interface ComparadorProps {
  catalogo: AutoCatalogo[]
  /** Los dos lugares de la arena; null si está libre. */
  lugares: [IdAuto | null, IdAuto | null]
  recorridos: RecorridoForm[]
  errores: ErrorRecorrido[]
  lugarCarga: LugarCarga
  /** null si faltan autos o si los recorridos no son válidos. */
  resultado: ResultadoVs | null
  anteriores: VsAnterior[]
  anioTenencia: number
  onTocarAuto: (id: IdAuto) => void
  onSacarLugar: (lugar: 0 | 1) => void
  onCambiarRecorrido: (id: string, cambios: Partial<Omit<RecorridoForm, 'id'>>) => void
  onAgregarRecorrido: () => void
  onQuitarRecorrido: (id: string) => void
  onCambiarCarga: (lugar: LugarCarga) => void
  onAbrirAnterior: (id: string) => void
}

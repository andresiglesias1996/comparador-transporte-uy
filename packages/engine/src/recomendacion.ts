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

const COMPONENTES: readonly Componente[] = [
  'energia',
  'mantenimiento',
  'patente',
  'seguro',
  'depreciacion',
]

// R-09: con empate exacto gana `a`.
export function recomendar(a: CostoAuto, b: CostoAuto): Recomendacion {
  const [ganador, otro] = b.total < a.total ? [b, a] : [a, b]
  const diferenciaMes = otro.total - ganador.total
  const diferenciaPorcentaje = diferenciaMes / ganador.total

  let componenteQueMasPesa: Componente = 'energia'
  let mayorVentaja = -Infinity
  for (const c of COMPONENTES) {
    const ventaja = otro.componentes[c] - ganador.componentes[c]
    if (ventaja > mayorVentaja) {
      mayorVentaja = ventaja
      componenteQueMasPesa = c
    }
  }

  return {
    ganador: ganador.auto,
    otro: otro.auto,
    diferenciaMes,
    diferenciaPorcentaje,
    parejos: diferenciaPorcentaje < UMBRAL_PAREJOS,
    componenteQueMasPesa,
  }
}

import { CATALOGO, type IdAuto } from '@ctu/data'
import {
  costoAuto,
  kmPorMes,
  recomendar,
  type CostoAuto,
  type LugarCarga,
  type Recorrido,
} from '@ctu/engine'
import { describe, expect, it } from 'vitest'
import { autoMotor, parametrosDesdeDatos } from '../src/parametros'

// Los datos reales del catálogo pasados por el motor: lo que ve la persona en la web.

const E1: Recorrido[] = [{ km: 20, idaYVuelta: true, vecesPorSemana: 5, tipo: 'ciudad' }]

function costo(id: IdAuto, r: Recorrido[] = E1, lugar: LugarCarga = 'casa-simple'): CostoAuto {
  const a = CATALOGO.find((x) => x.id === id)
  if (!a) throw new Error(`falta ${id}`)
  const m = autoMotor(a)
  if ('faltan' in m) throw new Error(`${id}: faltan ${m.faltan.join(', ')}`)
  return costoAuto(m, kmPorMes(r), lugar, parametrosDesdeDatos())
}

describe('E-1 E-4 E-10 E-13 totales mensuales de los siete autos con E-1', () => {
  const casos: [IdAuto, number][] = [
    ['byd-seagull-ev300', 7838.74],
    ['byd-yuan-pro-gs', 10_641.99],
    ['dongfeng-nammi-330', 8332.52],
    ['chevrolet-onix-lt', 14_010.55],
    ['hyundai-hb20-comfort', 13_505.49],
    ['renault-kwid-evolution', 11_858.73],
    ['chevrolet-onix-usado', 12_154.0],
  ]
  for (const [id, total] of casos) {
    it(`${id} cuesta ${total.toFixed(2)} $ por mes`, () => {
      expect(costo(id).total).toBeCloseTo(total, 1)
    })
  }

  it('E-13 Nammi: energía de 1.333,82 $', () => {
    expect(costo('dongfeng-nammi-330').componentes.energia).toBeCloseTo(1333.82, 1)
  })

  it('E-13 HB20: nafta 5.893,99 $ y mantenimiento 473,76 $', () => {
    const c = costo('hyundai-hb20-comfort')
    expect(c.componentes.energia).toBeCloseTo(5893.99, 1)
    expect(c.componentes.mantenimiento).toBeCloseTo(473.76, 1)
  })

  it('E-13 Kwid: nafta de 5.090,26 $', () => {
    expect(costo('renault-kwid-evolution').componentes.energia).toBeCloseTo(5090.26, 1)
  })

  it('E-10 Yuan Pro: desglose completo', () => {
    const c = costo('byd-yuan-pro-gs').componentes
    expect(c.energia).toBeCloseTo(1090.26, 1)
    expect(c.mantenimiento).toBeCloseTo(226.39, 1)
    expect(c.patente).toBeCloseTo(2305.05, 1)
    expect(c.seguro).toBeCloseTo(1385.42, 1)
    expect(c.depreciacion).toBeCloseTo(5634.87, 1)
  })
})

describe('E-2 lugar de carga con los datos del catálogo', () => {
  it('Seagull: energía de 840,04 $ (simple), 474,19 $ (doble) y 995,67 $ (pública)', () => {
    expect(costo('byd-seagull-ev300', E1, 'casa-simple').componentes.energia).toBeCloseTo(840.04, 1)
    expect(costo('byd-seagull-ev300', E1, 'casa-doble').componentes.energia).toBeCloseTo(474.19, 1)
    expect(costo('byd-seagull-ev300', E1, 'publica').componentes.energia).toBeCloseTo(995.67, 1)
  })

  it('E-10 Yuan Pro con pública: 1.228,04 $ usando su batería', () => {
    expect(costo('byd-yuan-pro-gs', E1, 'publica').componentes.energia).toBeCloseTo(1228.04, 1)
  })

  it('el Onix no cambia con el lugar de carga', () => {
    expect(costo('chevrolet-onix-lt', E1, 'publica')).toEqual(
      costo('chevrolet-onix-lt', E1, 'casa-simple'),
    )
  })
})

describe('E-1 E-4 E-10 recomendaciones con los datos del catálogo', () => {
  it('E-1 el Seagull le gana al Onix LT', () => {
    const r = recomendar(costo('byd-seagull-ev300'), costo('chevrolet-onix-lt'))
    expect(r.ganador).toBe('byd-seagull-ev300')
    expect(r.parejos).toBe(false)
  })

  it('E-10 el Seagull le gana al Yuan Pro por 2.803,25 $ al mes, sobre todo en depreciación', () => {
    const r = recomendar(costo('byd-seagull-ev300'), costo('byd-yuan-pro-gs'))
    expect(r.ganador).toBe('byd-seagull-ev300')
    expect(r.diferenciaMes).toBeCloseTo(2803.25, 1)
    expect(r.componenteQueMasPesa).toBe('depreciacion')
  })

  it('E-4 el Kwid y el Onix usado quedan parejos y el Kwid gana en nafta', () => {
    const r = recomendar(costo('renault-kwid-evolution'), costo('chevrolet-onix-usado'))
    expect(r.ganador).toBe('renault-kwid-evolution')
    expect(r.parejos).toBe(true)
    expect(r.diferenciaMes).toBeCloseTo(295.27, 1)
    expect(r.componenteQueMasPesa).toBe('energia')
  })
})

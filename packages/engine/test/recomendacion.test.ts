import { describe, expect, it } from 'vitest'
import type { Componente, CostoAuto } from '../src/costos'
import { UMBRAL_PAREJOS, recomendar } from '../src/recomendacion'

function costo(auto: string, c: Partial<Record<Componente, number>>): CostoAuto {
  const componentes: Record<Componente, number> = {
    energia: 0,
    mantenimiento: 0,
    patente: 0,
    seguro: 0,
    depreciacion: 0,
    ...c,
  }
  const total = Object.values(componentes).reduce((a, b) => a + b, 0)
  return { auto, componentes, total }
}

describe('R-09 recomendación', () => {
  it('el umbral de parejos es 5 %', () => {
    expect(UMBRAL_PAREJOS).toBe(0.05)
  })

  it('E-1 CA-7 recomienda el de menor total y dice por cuánto', () => {
    const seagull = costo('seagull', { energia: 840.04, depreciacion: 6998.7 })
    const onix = costo('onix', { energia: 5721.9, depreciacion: 8288.65 })
    const r = recomendar(seagull, onix)
    expect(r.ganador).toBe('seagull')
    expect(r.otro).toBe('onix')
    expect(r.diferenciaMes).toBeCloseTo(onix.total - seagull.total, 9)
    expect(r.diferenciaPorcentaje).toBeCloseTo((onix.total - seagull.total) / seagull.total, 9)
    expect(r.parejos).toBe(false)
  })

  it('R-09 el orden de los argumentos no cambia al ganador', () => {
    const barato = costo('barato', { energia: 1000 })
    const caro = costo('caro', { energia: 2000 })
    expect(recomendar(barato, caro).ganador).toBe('barato')
    expect(recomendar(caro, barato).ganador).toBe('barato')
    expect(recomendar(caro, barato).otro).toBe('caro')
  })

  it('E-10 CA-7 dice en qué componente el ganador le saca más ventaja', () => {
    // diferencias a favor del Seagull: energía 250,22; patente 741,18; depreciación 1.811,85
    const seagull = costo('seagull', {
      energia: 840.04,
      mantenimiento: 226.39,
      patente: 1563.87,
      seguro: 1385.42,
      depreciacion: 3823.02,
    })
    const yuan = costo('yuan', {
      energia: 1090.26,
      mantenimiento: 226.39,
      patente: 2305.05,
      seguro: 1385.42,
      depreciacion: 5634.87,
    })
    const r = recomendar(seagull, yuan)
    expect(r.ganador).toBe('seagull')
    expect(r.diferenciaMes).toBeCloseTo(2803.25, 1)
    expect(r.componenteQueMasPesa).toBe('depreciacion')
    expect(r.parejos).toBe(false)
  })

  it('E-4 CA-7 a menos de 5 % están parejos y el componente es donde gana el ganador', () => {
    // Kwid 11.858,73 contra Onix usado 12.154,00: 2,5 %; la ventaja grande del Kwid es la nafta
    const kwid = costo('kwid', {
      energia: 5090.26,
      mantenimiento: 473.76,
      patente: 1990.18,
      seguro: 1385.42,
      depreciacion: 2919.1,
    })
    const usado = costo('usado', {
      energia: 5721.9,
      mantenimiento: 473.76,
      patente: 1419.96,
      seguro: 1385.42,
      depreciacion: 3152.96,
    })
    const r = recomendar(kwid, usado)
    expect(r.ganador).toBe('kwid')
    expect(r.parejos).toBe(true)
    expect(r.diferenciaMes).toBeCloseTo(295.27, 1)
    expect(r.diferenciaPorcentaje).toBeCloseTo(0.025, 3)
    expect(r.componenteQueMasPesa).toBe('energia')
  })

  it('R-09 la diferencia se mide contra el menor: justo 5 % ya no es parejos', () => {
    const r = recomendar(costo('a', { energia: 100 }), costo('b', { energia: 105 }))
    expect(r.diferenciaPorcentaje).toBeCloseTo(0.05, 12)
    expect(r.parejos).toBe(false)
  })

  it('R-09 apenas debajo de 5 % son parejos', () => {
    const r = recomendar(costo('a', { energia: 100 }), costo('b', { energia: 104.99 }))
    expect(r.parejos).toBe(true)
  })

  it('R-09 con empate exacto gana el primero y quedan parejos', () => {
    const r = recomendar(costo('a', { energia: 100 }), costo('b', { energia: 100 }))
    expect(r.ganador).toBe('a')
    expect(r.otro).toBe('b')
    expect(r.diferenciaMes).toBe(0)
    expect(r.parejos).toBe(true)
  })

  it('R-09 la diferencia en pesos nunca es negativa', () => {
    const r = recomendar(costo('a', { energia: 3000 }), costo('b', { energia: 1000 }))
    expect(r.diferenciaMes).toBe(2000)
  })

  describe('X-1 componente que más pesa', () => {
    for (const c of ['mantenimiento', 'patente', 'seguro'] as const) {
      it(`X-1 R-09 si la mayor ventaja del ganador está en ${c}, lo dice`, () => {
        const r = recomendar(costo('a', { [c]: 100 }), costo('b', { [c]: 900, energia: 50 }))
        expect(r.ganador).toBe('a')
        expect(r.componenteQueMasPesa).toBe(c)
      })
    }

    it('X-2 R-09 la ventaja es una resta: un componente grande en los dos autos no pesa', () => {
      // depreciación 5.000 contra 5.000 no es ventaja; la energía (100 contra 400) sí
      const r = recomendar(
        costo('a', { energia: 100, depreciacion: 5000 }),
        costo('b', { energia: 400, depreciacion: 5000 }),
      )
      expect(r.componenteQueMasPesa).toBe('energia')
    })
  })
})

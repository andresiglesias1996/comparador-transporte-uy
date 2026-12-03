import { describe, expect, it } from 'vitest'
import { ANIOS_TENENCIA, CATALOGO, type Auto, type IdAuto } from '../src/autos'
import { VALORES } from '../src/valores'

function auto(id: IdAuto): Auto {
  const a = CATALOGO.find((x) => x.id === id)
  if (!a) throw new Error(`falta ${id} en el catálogo`)
  return a
}

const ORDEN: IdAuto[] = [
  'byd-seagull-ev300',
  'byd-yuan-pro-gs',
  'dongfeng-nammi-330',
  'chevrolet-onix-lt',
  'hyundai-hb20-comfort',
  'renault-kwid-evolution',
  'chevrolet-onix-usado',
]

function mantenimientoDe(a: Auto) {
  if (!('monto' in a.mantenimiento)) throw new Error(`${a.id}: mantenimiento sin monto`)
  return a.mantenimiento
}

describe('CA-1 catálogo de siete autos', () => {
  it('son los siete, en el orden en que se muestran', () => {
    expect(CATALOGO.map((a) => a.id)).toEqual(ORDEN)
  })

  it('tiene nombre, tipo, condición y precio en USD', () => {
    const esperado: [IdAuto, string, 'electrico' | 'nafta', '0km' | 'usado', number][] = [
      ['byd-seagull-ev300', 'BYD Seagull EV300', 'electrico', '0km', 18_990],
      ['byd-yuan-pro-gs', 'BYD Yuan Pro GS', 'electrico', '0km', 27_990],
      ['dongfeng-nammi-330', 'Dongfeng Nammi 330', 'electrico', '0km', 18_990],
      ['chevrolet-onix-lt', 'Chevrolet Onix LT 1.0', 'nafta', '0km', 18_990],
      ['hyundai-hb20-comfort', 'Hyundai HB20 1.0 Comfort', 'nafta', '0km', 16_990],
      ['renault-kwid-evolution', 'Renault Kwid Evolution 1.0 SCe', 'nafta', '0km', 14_500],
      ['chevrolet-onix-usado', 'Chevrolet Onix usado 2018-2021', 'nafta', 'usado', 11_495],
    ]
    for (const [id, nombre, tipo, condicion, precio] of esperado) {
      const a = auto(id)
      expect(a.nombre).toBe(nombre)
      expect(a.tipo).toBe(tipo)
      expect(a.condicion).toBe(condicion)
      expect(a.precioUsd.valor).toBe(precio)
    }
  })

  it('los eléctricos traen batería, consumo y autonomía con su ciclo', () => {
    const esperado: [IdAuto, number, number, 'CLTC' | 'NEDC'][] = [
      ['byd-seagull-ev300', 30.08, 300, 'CLTC'],
      ['byd-yuan-pro-gs', 45.12, 380, 'NEDC'],
      ['dongfeng-nammi-330', 31.4, 330, 'CLTC'],
    ]
    for (const [id, bateria, autonomia, ciclo] of esperado) {
      const a = auto(id)
      if (a.tipo !== 'electrico') throw new Error(`${id} debería ser eléctrico`)
      expect(a.bateriaKwh.valor).toBe(bateria)
      expect(a.autonomiaKm.valor).toBe(autonomia)
      expect(a.autonomiaKm.ciclo).toBe(ciclo)
    }
  })

  it('consumo de los eléctricos: Seagull 9,4 y Yuan Pro 12,2 kWh/100 km', () => {
    const consumo = (id: IdAuto) => {
      const a = auto(id)
      if (a.tipo !== 'electrico') throw new Error(`${id} debería ser eléctrico`)
      return a.consumoKwh100.valor
    }
    expect(consumo('byd-seagull-ev300')).toBe(9.4)
    expect(consumo('byd-yuan-pro-gs')).toBe(12.2)
  })

  it('E-13 el Nammi homologado en Chile da 6,7 km/kWh, o sea 100 / 6,7 kWh/100 km', () => {
    const a = auto('dongfeng-nammi-330')
    if (a.tipo !== 'electrico') throw new Error('el Nammi es eléctrico')
    expect(a.consumoKwh100.valor).toBeCloseTo(100 / 6.7, 4)
  })

  it('consumo de los autos a nafta, en km/l de ciudad y de ruta', () => {
    const esperado: [IdAuto, number, number][] = [
      ['chevrolet-onix-lt', 13.7, 17.7],
      ['hyundai-hb20-comfort', 13.3, 15.4],
      ['renault-kwid-evolution', 15.4, 22.7],
      ['chevrolet-onix-usado', 13.7, 17.7],
    ]
    for (const [id, ciudad, ruta] of esperado) {
      const a = auto(id)
      if (a.tipo !== 'nafta') throw new Error(`${id} debería ser a nafta`)
      expect(a.kmPorLitroCiudad.valor).toBe(ciudad)
      expect(a.kmPorLitroRuta.valor).toBe(ruta)
    }
  })

  it('la tenencia es de 5 años', () => {
    expect(ANIOS_TENENCIA).toBe(5)
  })
})

describe('E-6 E-13 CA-10 datos de otro país y aproximados, con su aviso', () => {
  it('el consumo del Onix, del HB20 y del Onix usado es de Brasil y por revalidar', () => {
    for (const id of [
      'chevrolet-onix-lt',
      'hyundai-hb20-comfort',
      'chevrolet-onix-usado',
    ] as const) {
      const a = auto(id)
      if (a.tipo !== 'nafta') throw new Error(`${id} debería ser a nafta`)
      for (const v of [a.kmPorLitroCiudad, a.kmPorLitroRuta]) {
        expect(v.estado, id).toBe('por-revalidar')
        expect(v.fuente?.pais, id).toBe('BR')
      }
    }
  })

  it('el consumo del Nammi es de Chile y el del Kwid de Argentina, los dos por revalidar', () => {
    const nammi = auto('dongfeng-nammi-330')
    const kwid = auto('renault-kwid-evolution')
    if (nammi.tipo !== 'electrico' || kwid.tipo !== 'nafta') throw new Error('tipos del catálogo')
    expect(nammi.consumoKwh100.estado).toBe('por-revalidar')
    expect(nammi.consumoKwh100.fuente?.pais).toBe('CL')
    for (const v of [kwid.kmPorLitroCiudad, kwid.kmPorLitroRuta]) {
      expect(v.estado).toBe('por-revalidar')
      expect(v.fuente?.pais).toBe('AR')
    }
  })

  it('R-04 el mantenimiento de BYD: USD 130 cada 20.000 km', () => {
    const m = mantenimientoDe(auto('byd-seagull-ev300'))
    expect(m.monto.valor).toBe(130)
    expect(m.cadaKm).toBe(20_000)
    expect(m.moneda).toBe('USD')
  })

  it('R-04 el mantenimiento del Onix: R$ 4.524 cada 60.000 km, de Brasil y por revalidar', () => {
    for (const id of ['chevrolet-onix-lt', 'chevrolet-onix-usado'] as const) {
      const m = mantenimientoDe(auto(id))
      expect(m.monto.valor).toBe(4524)
      expect(m.cadaKm).toBe(60_000)
      expect(m.moneda).toBe('BRL')
      expect(m.monto.estado).toBe('por-revalidar')
      expect(m.monto.fuente?.pais).toBe('BR')
    }
  })

  it('el mantenimiento que falta se toma de un auto parecido y queda aproximado', () => {
    const byd = mantenimientoDe(auto('byd-seagull-ev300'))
    const onix = mantenimientoDe(auto('chevrolet-onix-lt'))
    for (const id of ['byd-yuan-pro-gs', 'dongfeng-nammi-330'] as const) {
      const m = mantenimientoDe(auto(id))
      expect(m.monto.estado, id).toBe('aproximado')
      expect([m.monto.valor, m.cadaKm, m.moneda], id).toEqual([
        byd.monto.valor,
        byd.cadaKm,
        byd.moneda,
      ])
    }
    for (const id of ['hyundai-hb20-comfort', 'renault-kwid-evolution'] as const) {
      const m = mantenimientoDe(auto(id))
      expect(m.monto.estado, id).toBe('aproximado')
      expect([m.monto.valor, m.cadaKm, m.moneda], id).toEqual([
        onix.monto.valor,
        onix.cadaKm,
        onix.moneda,
      ])
    }
  })

  it('hoy ninguno de los siete tiene un dato pendiente', () => {
    expect(CATALOGO).toHaveLength(7)
    for (const a of CATALOGO) {
      const m = 'monto' in a.mantenimiento ? a.mantenimiento.monto : a.mantenimiento
      const valores =
        a.tipo === 'electrico'
          ? [a.precioUsd, a.bateriaKwh, a.consumoKwh100, a.autonomiaKm, m]
          : [a.precioUsd, a.kmPorLitroCiudad, a.kmPorLitroRuta, m]
      for (const v of valores) expect(v.estado, a.id).not.toBe('pendiente')
    }
  })

  it('todo valor de un auto trae fuente con fecha, aunque sea aproximado', () => {
    expect(CATALOGO).toHaveLength(7)
    for (const a of CATALOGO) {
      const m = 'monto' in a.mantenimiento ? a.mantenimiento.monto : a.mantenimiento
      const valores =
        a.tipo === 'electrico'
          ? [a.precioUsd, a.bateriaKwh, a.consumoKwh100, a.autonomiaKm, m]
          : [a.precioUsd, a.kmPorLitroCiudad, a.kmPorLitroRuta, m]
      for (const v of valores) {
        expect(v.fuente?.nombre.trim(), a.id).toBeTruthy()
        expect(v.fuente?.fechaDato, a.id).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      }
    }
  })
})

describe('R-05 R-07 patente y depreciación de cada auto', () => {
  it('los eléctricos usan la patente del 3 % y la tasa de un 0 km', () => {
    for (const id of ['byd-seagull-ev300', 'byd-yuan-pro-gs', 'dongfeng-nammi-330'] as const) {
      const a = auto(id)
      expect(a.alicuotaPatente).toBe('patente-electrico-0km')
      expect(a.tasaDepreciacion).toBe('depreciacion-0km')
    }
  })

  it('los nafta 0 km usan el 5 % y el 6,9 %; el usado, el 4,5 % y el 10 %', () => {
    for (const id of [
      'chevrolet-onix-lt',
      'hyundai-hb20-comfort',
      'renault-kwid-evolution',
    ] as const) {
      expect(auto(id).alicuotaPatente).toBe('patente-nafta-0km')
      expect(auto(id).tasaDepreciacion).toBe('depreciacion-0km')
    }
    expect(auto('chevrolet-onix-usado').alicuotaPatente).toBe('patente-nafta-usado')
    expect(auto('chevrolet-onix-usado').tasaDepreciacion).toBe('depreciacion-usado')
  })

  it('los ids de patente y depreciación existen en VALORES', () => {
    expect(CATALOGO).toHaveLength(7)
    for (const a of CATALOGO) {
      expect(VALORES[a.alicuotaPatente], a.id).toBeDefined()
      expect(VALORES[a.tasaDepreciacion], a.id).toBeDefined()
    }
  })
})

describe('E-6 CA-10 las fuentes de los autos no son oficiales', () => {
  const oficial = (v: { fuente: unknown }) => (v.fuente as { oficial?: unknown } | null)?.oficial

  it('precios de Autoblog y Mercado Libre, y datos de Brasil, Chile y Argentina: oficial false', () => {
    expect(CATALOGO).toHaveLength(7)
    for (const a of CATALOGO) {
      const m = 'monto' in a.mantenimiento ? a.mantenimiento.monto : a.mantenimiento
      const valores =
        a.tipo === 'electrico'
          ? [a.precioUsd, a.bateriaKwh, a.consumoKwh100, a.autonomiaKm, m]
          : [a.precioUsd, a.kmPorLitroCiudad, a.kmPorLitroRuta, m]
      for (const v of valores) expect(oficial(v), a.id).toBe(false)
    }
  })
})

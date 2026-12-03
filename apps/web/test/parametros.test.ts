import { CATALOGO, type Auto, type IdAuto } from '@ctu/data'
import { describe, expect, it } from 'vitest'
import { autoMotor, parametrosDesdeDatos } from '../src/parametros'

function auto(id: IdAuto): Auto {
  const a = CATALOGO.find((x) => x.id === id)
  if (!a) throw new Error(`falta ${id} en el catálogo`)
  return a
}

const PENDIENTE = {
  descripcion: 'Mantenimiento',
  valor: null,
  unidad: 'USD',
  fuente: null,
  vigenteDesde: null,
  vigenteHasta: null,
  estado: 'pendiente',
} as const

describe('R-02 R-08 parámetros del motor desde @ctu/data', () => {
  it('trae las tarifas, la nafta, el seguro, la cotización y los años de tenencia', () => {
    expect(parametrosDesdeDatos()).toEqual({
      dolar: 40.188,
      real: 7.25,
      iva: 1.22,
      kwhSimple: 8.452,
      kwhDobleFueraPunta: 4.771,
      kwhPublica: 10.4,
      cargoBasePublica: 54.8,
      naftaLitro: 90.45,
      seguroAnual: 16_625,
      aniosTenencia: 5,
    })
  })
})

describe('autoMotor convierte un auto del catálogo a la forma numérica del motor', () => {
  it('Seagull: eléctrico con mantenimiento de BYD en dólares', () => {
    expect(autoMotor(auto('byd-seagull-ev300'))).toEqual({
      id: 'byd-seagull-ev300',
      tipo: 'electrico',
      precioUsd: 18_990,
      consumoKwh100: 9.4,
      bateriaKwh: 30.08,
      autonomiaKm: 300,
      mantenimiento: { monto: 130, cadaKm: 20_000, cotizacion: 40.188 },
      alicuota: 0.03,
      tasa: 0.069,
    })
  })

  it('Onix LT: nafta con mantenimiento en reales cotizado al real', () => {
    expect(autoMotor(auto('chevrolet-onix-lt'))).toEqual({
      id: 'chevrolet-onix-lt',
      tipo: 'nafta',
      precioUsd: 18_990,
      kmPorLitroCiudad: 13.7,
      kmPorLitroRuta: 17.7,
      mantenimiento: { monto: 4524, cadaKm: 60_000, cotizacion: 7.25 },
      alicuota: 0.05,
      tasa: 0.069,
    })
  })

  it('Onix usado: patente del 4,5 % y depreciación del 10 %', () => {
    const m = autoMotor(auto('chevrolet-onix-usado'))
    expect(m).toMatchObject({ precioUsd: 11_495, alicuota: 0.045, tasa: 0.1 })
  })

  it('los siete del catálogo se pueden convertir', () => {
    expect(CATALOGO).toHaveLength(7)
    for (const a of CATALOGO) expect(autoMotor(a), a.id).not.toHaveProperty('faltan')
  })

  it('un auto con el mantenimiento pendiente no se convierte y dice qué falta', () => {
    const sinMantenimiento: Auto = { ...auto('chevrolet-onix-lt'), mantenimiento: PENDIENTE }
    const r = autoMotor(sinMantenimiento)
    expect(r).toHaveProperty('faltan')
    const faltan = 'faltan' in r ? r.faltan : []
    expect(faltan.length).toBeGreaterThan(0)
    expect(faltan.some((t) => /mantenimiento/i.test(t))).toBe(true)
  })

  it('un auto con el consumo pendiente tampoco se convierte', () => {
    const base = auto('byd-seagull-ev300')
    if (base.tipo !== 'electrico') throw new Error('el Seagull es eléctrico')
    const r = autoMotor({ ...base, consumoKwh100: { ...PENDIENTE, descripcion: 'Consumo' } })
    expect(r).toHaveProperty('faltan')
  })
})

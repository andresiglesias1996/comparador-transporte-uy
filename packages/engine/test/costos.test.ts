import { describe, expect, it } from 'vitest'
import {
  costoAuto,
  costoNafta,
  depreciacion,
  energiaElectrico,
  llegaSinCargar,
  mantenimiento,
  patente,
  seguro,
  type AutoMotor,
  type Componente,
  type MantenimientoMotor,
} from '../src/costos'
import { kmPorMes } from '../src/recorridos'
import { P } from './parametros'

const BYD: MantenimientoMotor = { monto: 130, cadaKm: 20_000, cotizacion: P.dolar }
const ONIX: MantenimientoMotor = { monto: 4524, cadaKm: 60_000, cotizacion: P.real }

const SEAGULL: AutoMotor = {
  id: 'seagull',
  tipo: 'electrico',
  precioUsd: 18_990,
  consumoKwh100: 9.4,
  bateriaKwh: 30.08,
  autonomiaKm: 300,
  mantenimiento: BYD,
  alicuota: 0.03,
  tasa: 0.069,
}
const YUAN: AutoMotor = {
  id: 'yuan',
  tipo: 'electrico',
  precioUsd: 27_990,
  consumoKwh100: 12.2,
  bateriaKwh: 45.12,
  autonomiaKm: 380,
  mantenimiento: BYD,
  alicuota: 0.03,
  tasa: 0.069,
}
const ONIX_LT: AutoMotor = {
  id: 'onix-lt',
  tipo: 'nafta',
  precioUsd: 18_990,
  kmPorLitroCiudad: 13.7,
  kmPorLitroRuta: 17.7,
  mantenimiento: ONIX,
  alicuota: 0.05,
  tasa: 0.069,
}
const ONIX_USADO: AutoMotor = {
  ...ONIX_LT,
  id: 'onix-usado',
  precioUsd: 11_495,
  alicuota: 0.045,
  tasa: 0.1,
}

// E-1: 20 km, ida y vuelta, 5 por semana, en ciudad
const KM_E1 = { ciudad: 866.6667, ruta: 0, total: 866.6667 }
const KWH_E1_SEAGULL = (KM_E1.total * 9.4) / 100

describe('R-02 energía de un eléctrico', () => {
  it('E-1 R-02 en casa con tarifa simple: kWh × 8,452 × 1,22', () => {
    // 81,467 kWh × 8,452 × 1,22 = 840,04
    expect(energiaElectrico(KWH_E1_SEAGULL, 'casa-simple', 30.08, P)).toBeCloseTo(840.04, 1)
  })

  it('E-2 R-02 en casa con doble horario: kWh × 4,771 × 1,22', () => {
    // 81,467 × 4,771 × 1,22 = 474,19
    expect(energiaElectrico(KWH_E1_SEAGULL, 'casa-doble', 30.08, P)).toBeCloseTo(474.19, 1)
  })

  it('E-2 R-02 pública: kWh × 10,4 + (kWh / batería) × 54,8', () => {
    // 81,467 × 10,4 + (81,467 / 30,08) × 54,8 = 847,25 + 148,42 = 995,67
    expect(energiaElectrico(KWH_E1_SEAGULL, 'publica', 30.08, P)).toBeCloseTo(995.67, 1)
  })

  it('E-10 R-02 pública del Yuan Pro usa su batería de 45,12 kWh', () => {
    // 105,73 kWh × 10,4 + (105,73 / 45,12) × 54,8 = 1.099,63 + 128,41 = 1.228,04
    const kwh = (KM_E1.total * 12.2) / 100
    expect(energiaElectrico(kwh, 'publica', 45.12, P)).toBeCloseTo(1228.04, 1)
  })

  it('R-02 sin kWh no hay costo de energía en casa', () => {
    expect(energiaElectrico(0, 'casa-simple', 30.08, P)).toBe(0)
    expect(energiaElectrico(0, 'casa-doble', 30.08, P)).toBe(0)
  })

  it('R-02 con más kWh la energía nunca baja, en los tres lugares', () => {
    for (const lugar of ['casa-simple', 'casa-doble', 'publica'] as const) {
      let anterior = -1
      for (const kwh of [10, 50, 100, 400]) {
        const e = energiaElectrico(kwh, lugar, 30, P)
        expect(e).toBeGreaterThan(anterior)
        anterior = e
      }
    }
  })

  it('R-02 el doble horario sale más barato que la tarifa simple', () => {
    expect(energiaElectrico(100, 'casa-doble', 30, P)).toBeLessThan(
      energiaElectrico(100, 'casa-simple', 30, P),
    )
  })

  it('R-02 una batería más chica carga más veces y cuesta más en la pública', () => {
    expect(energiaElectrico(100, 'publica', 20, P)).toBeGreaterThan(
      energiaElectrico(100, 'publica', 40, P),
    )
  })
})

describe('R-03 nafta', () => {
  it('E-1 R-03 el Onix en ciudad: km / km por litro × 90,45', () => {
    // 866,67 / 13,7 = 63,26 l; × 90,45 = 5.721,90
    expect(costoNafta(KM_E1, 13.7, 17.7, P)).toBeCloseTo(5721.9, 1)
  })

  it('E-3 R-03 ciudad y ruta usan su propio consumo', () => {
    // 866,67 / 13,7 + 866,67 / 17,7 = 112,22 l; × 90,45 = 10.150,71
    const km = { ciudad: 866.6667, ruta: 866.6667, total: 1733.3333 }
    expect(costoNafta(km, 13.7, 17.7, P)).toBeCloseTo(10150.71, 1)
  })

  it('CA-6 R-03 el mismo kilometraje en ruta rinde más que en ciudad', () => {
    const enCiudad = costoNafta({ ciudad: 1000, ruta: 0, total: 1000 }, 13.7, 17.7, P)
    const enRuta = costoNafta({ ciudad: 0, ruta: 1000, total: 1000 }, 13.7, 17.7, P)
    expect(enRuta).toBeLessThan(enCiudad)
  })

  it('R-03 un precio de nafta mayor nunca baja el costo', () => {
    const barata = costoNafta(KM_E1, 13.7, 17.7, P)
    const cara = costoNafta(KM_E1, 13.7, 17.7, { ...P, naftaLitro: P.naftaLitro + 10 })
    expect(cara).toBeGreaterThan(barata)
  })

  it('R-03 sin kilómetros no gasta nafta', () => {
    expect(costoNafta({ ciudad: 0, ruta: 0, total: 0 }, 13.7, 17.7, P)).toBe(0)
  })
})

describe('R-04 mantenimiento', () => {
  it('E-1 R-04 BYD: USD 130 cada 20.000 km al dólar', () => {
    // 866,67 × 130 / 20.000 × 40,188 = 226,39
    expect(mantenimiento(KM_E1.total, BYD)).toBeCloseTo(226.39, 1)
  })

  it('E-1 R-04 Onix: R$ 4.524 cada 60.000 km al real', () => {
    // 866,67 × 4.524 / 60.000 × 7,25 = 473,76
    expect(mantenimiento(KM_E1.total, ONIX)).toBeCloseTo(473.76, 1)
  })

  it('R-04 es proporcional a los km y cero sin km', () => {
    expect(mantenimiento(0, BYD)).toBe(0)
    expect(mantenimiento(2000, BYD)).toBeCloseTo(2 * mantenimiento(1000, BYD), 9)
  })
})

describe('R-05 patente', () => {
  it('E-1 R-05 Seagull: precio sin IVA × 3 % × dólar / 12', () => {
    // 18.990 / 1,22 × 0,03 × 40,188 / 12 = 1.563,87
    expect(patente(18_990, 0.03, P)).toBeCloseTo(1563.87, 1)
  })

  it('E-10 R-05 Yuan Pro: 2.305,05', () => {
    expect(patente(27_990, 0.03, P)).toBeCloseTo(2305.05, 1)
  })

  it('E-1 R-05 nafta 0 km al 5 % (Onix LT)', () => {
    // 18.990 / 1,22 × 0,05 × 40,188 / 12 = 2.606,46
    expect(patente(18_990, 0.05, P)).toBeCloseTo(2606.46, 1)
  })

  it('E-4 R-05 usado al 4,5 %', () => {
    // 11.495 / 1,22 × 0,045 × 40,188 / 12 = 1.419,96
    expect(patente(11_495, 0.045, P)).toBeCloseTo(1419.96, 1)
  })
})

describe('R-06 seguro', () => {
  it('R-06 es $U 16.625 por año repartido en 12 meses', () => {
    expect(seguro(P)).toBeCloseTo(1385.42, 2)
  })

  it('R-06 sigue el seguro anual del parámetro', () => {
    expect(seguro({ ...P, seguroAnual: 12_000 })).toBe(1000)
  })
})

describe('R-07 depreciación', () => {
  it('E-1 R-07 0 km al 6,9 % anual en 5 años', () => {
    // 18.990 × (1 − 0,931^5) / 60 × 40,188 = 3.823,02
    expect(depreciacion(18_990, 0.069, P)).toBeCloseTo(3823.02, 1)
  })

  it('E-10 R-07 Yuan Pro: 5.634,87', () => {
    expect(depreciacion(27_990, 0.069, P)).toBeCloseTo(5634.87, 1)
  })

  it('E-4 R-07 usado al 10 % anual: 3.152,96', () => {
    // 11.495 × (1 − 0,9^5) / 60 × 40,188
    expect(depreciacion(11_495, 0.1, P)).toBeCloseTo(3152.96, 1)
  })

  it('R-07 sin pérdida de valor no hay depreciación', () => {
    expect(depreciacion(18_990, 0, P)).toBe(0)
  })

  it('R-07 un auto más caro pierde más dólares con la misma tasa', () => {
    expect(depreciacion(27_990, 0.069, P)).toBeGreaterThan(depreciacion(18_990, 0.069, P))
  })
})

describe('R-08 total del auto', () => {
  const componentes: Componente[] = [
    'energia',
    'mantenimiento',
    'patente',
    'seguro',
    'depreciacion',
  ]

  it('E-1 R-08 Seagull en casa con tarifa simple: 7.838,74 $', () => {
    const c = costoAuto(SEAGULL, KM_E1, 'casa-simple', P)
    expect(c.auto).toBe('seagull')
    expect(c.total).toBeCloseTo(7838.74, 1)
    expect(c.componentes.energia).toBeCloseTo(840.04, 1)
    expect(c.componentes.mantenimiento).toBeCloseTo(226.39, 1)
    expect(c.componentes.patente).toBeCloseTo(1563.87, 1)
    expect(c.componentes.seguro).toBeCloseTo(1385.42, 1)
    expect(c.componentes.depreciacion).toBeCloseTo(3823.02, 1)
  })

  it('E-1 R-08 Onix LT: 14.010,55 $ con la nafta en el componente energía', () => {
    const c = costoAuto(ONIX_LT, KM_E1, 'casa-simple', P)
    expect(c.total).toBeCloseTo(14010.55, 1)
    expect(c.componentes.energia).toBeCloseTo(5721.9, 1)
  })

  it('E-10 R-08 Yuan Pro: 10.641,99 $ con su desglose', () => {
    const c = costoAuto(YUAN, KM_E1, 'casa-simple', P)
    expect(c.componentes.energia).toBeCloseTo(1090.26, 1)
    expect(c.componentes.mantenimiento).toBeCloseTo(226.39, 1)
    expect(c.componentes.patente).toBeCloseTo(2305.05, 1)
    expect(c.componentes.seguro).toBeCloseTo(1385.42, 1)
    expect(c.componentes.depreciacion).toBeCloseTo(5634.87, 1)
    expect(c.total).toBeCloseTo(10641.99, 1)
  })

  it('E-4 R-08 Onix usado: 12.154,00 $', () => {
    expect(costoAuto(ONIX_USADO, KM_E1, 'casa-simple', P).total).toBeCloseTo(12154.0, 1)
  })

  it('CA-4 R-08 el total es la suma exacta de los cinco componentes', () => {
    for (const auto of [SEAGULL, YUAN, ONIX_LT, ONIX_USADO]) {
      const c = costoAuto(
        auto,
        kmPorMes([{ km: 33, idaYVuelta: true, vecesPorSemana: 4, tipo: 'ruta' }]),
        'publica',
        P,
      )
      const suma = componentes.reduce((acc, k) => acc + c.componentes[k], 0)
      expect(c.total).toBeCloseTo(suma, 9)
      expect(Object.keys(c.componentes).sort()).toEqual([...componentes].sort())
    }
  })

  it('E-2 CA-5 R-08 el lugar de carga cambia la energía del eléctrico y nada más', () => {
    const simple = costoAuto(SEAGULL, KM_E1, 'casa-simple', P)
    const doble = costoAuto(SEAGULL, KM_E1, 'casa-doble', P)
    const publica = costoAuto(SEAGULL, KM_E1, 'publica', P)
    expect(doble.componentes.energia).toBeCloseTo(474.19, 1)
    expect(publica.componentes.energia).toBeCloseTo(995.67, 1)
    for (const k of componentes.filter((c) => c !== 'energia')) {
      expect(doble.componentes[k]).toBe(simple.componentes[k])
      expect(publica.componentes[k]).toBe(simple.componentes[k])
    }
  })

  it('E-2 CA-5 R-08 el lugar de carga no cambia nada de un auto a nafta', () => {
    const base = costoAuto(ONIX_LT, KM_E1, 'casa-simple', P)
    expect(costoAuto(ONIX_LT, KM_E1, 'casa-doble', P)).toEqual(base)
    expect(costoAuto(ONIX_LT, KM_E1, 'publica', P)).toEqual(base)
  })

  it('E-10 R-08 con carga pública la energía del Yuan Pro usa su batería', () => {
    expect(costoAuto(YUAN, KM_E1, 'publica', P).componentes.energia).toBeCloseTo(1228.04, 1)
  })

  it('E-3 CA-6 R-08 un auto a nafta con ciudad y ruta: energía 10.150,71 $', () => {
    const km = kmPorMes([
      { km: 20, idaYVuelta: true, vecesPorSemana: 5, tipo: 'ciudad' },
      { km: 100, idaYVuelta: true, vecesPorSemana: 1, tipo: 'ruta' },
    ])
    expect(costoAuto(ONIX_LT, km, 'casa-simple', P).componentes.energia).toBeCloseTo(10150.71, 1)
  })

  it('R-08 una nafta más cara nunca favorece al auto a nafta', () => {
    const base = costoAuto(ONIX_LT, KM_E1, 'casa-simple', P).total
    const cara = costoAuto(ONIX_LT, KM_E1, 'casa-simple', {
      ...P,
      naftaLitro: P.naftaLitro * 1.2,
    }).total
    expect(cara).toBeGreaterThan(base)
  })

  it('R-08 sin kilómetros quedan solo patente, seguro y depreciación', () => {
    const c = costoAuto(SEAGULL, { ciudad: 0, ruta: 0, total: 0 }, 'casa-simple', P)
    expect(c.componentes.energia).toBe(0)
    expect(c.componentes.mantenimiento).toBe(0)
    expect(c.total).toBeCloseTo(
      c.componentes.patente + c.componentes.seguro + c.componentes.depreciacion,
      9,
    )
  })
})

describe('R-10 viabilidad de un eléctrico', () => {
  it('E-11 R-10 el Seagull (300 km) no llega a 320 km', () => {
    expect(llegaSinCargar(320, 300)).toBe(false)
  })

  it('E-11 R-10 el Yuan Pro (380 km) llega a 320 km', () => {
    expect(llegaSinCargar(320, 380)).toBe(true)
  })

  it('R-10 con la autonomía justa llega; un kilómetro más no', () => {
    expect(llegaSinCargar(300, 300)).toBe(true)
    expect(llegaSinCargar(300.01, 300)).toBe(false)
  })
})

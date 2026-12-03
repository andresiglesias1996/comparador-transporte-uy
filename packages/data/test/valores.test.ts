import { describe, expect, it } from 'vitest'
import { VALORES, type IdValor } from '../src/valores'

const IDS: IdValor[] = [
  'dolar',
  'real',
  'iva',
  'ute-simple-kwh',
  'ute-doble-fuera-punta-kwh',
  'ute-publica-ac-kwh',
  'ute-publica-ac-cargo-base',
  'nafta-super-litro',
  'patente-electrico-0km',
  'patente-nafta-0km',
  'patente-nafta-usado',
  'seguro-anual',
  'depreciacion-0km',
  'depreciacion-usado',
]

const FECHA = /^\d{4}-\d{2}-\d{2}$/

describe('E-6 CA-10 valores con fuente, fecha y estado', () => {
  it('tiene los 14 valores de la SPEC y cada uno con su propio id', () => {
    expect(Object.keys(VALORES).sort()).toEqual([...IDS].sort())
    for (const id of IDS) expect(VALORES[id].id).toBe(id)
  })

  it('cada valor tiene descripción y unidad para mostrarlos', () => {
    for (const id of IDS) {
      expect(VALORES[id].descripcion.trim(), id).not.toBe('')
      expect(VALORES[id].unidad.trim(), id).not.toBe('')
    }
  })

  it('un valor no pendiente trae número, fuente con nombre, url, fecha y país', () => {
    for (const id of IDS) {
      const v = VALORES[id]
      if (v.estado === 'pendiente') continue
      expect(typeof v.valor, id).toBe('number')
      expect(v.fuente, id).not.toBeNull()
      expect(v.fuente?.nombre.trim(), id).toBeTruthy()
      expect(v.fuente?.url, id).toMatch(/^https?:\/\//)
      expect(v.fuente?.fechaDato, id).toMatch(FECHA)
      expect(['UY', 'BR', 'AR', 'CL'], id).toContain(v.fuente?.pais)
    }
  })

  it('solo un valor pendiente puede no tener número ni fuente', () => {
    for (const id of IDS) {
      const v = VALORES[id]
      expect(v.valor === null, id).toBe(v.estado === 'pendiente')
      expect(v.fuente === null, id).toBe(v.estado === 'pendiente')
    }
  })

  it('las vigencias, si están, son fechas AAAA-MM-DD y desde no pasa de hasta', () => {
    for (const id of IDS) {
      const { vigenteDesde, vigenteHasta } = VALORES[id]
      if (vigenteDesde) expect(vigenteDesde, id).toMatch(FECHA)
      if (vigenteHasta) expect(vigenteHasta, id).toMatch(FECHA)
      if (vigenteDesde && vigenteHasta) expect(vigenteDesde <= vigenteHasta, id).toBe(true)
    }
  })

  it('el estado es uno de los cinco de la SPEC', () => {
    for (const id of IDS) {
      expect(['verificado', 'secundario', 'aproximado', 'por-revalidar', 'pendiente']).toContain(
        VALORES[id].estado,
      )
    }
  })
})

describe('E-1 valores de las reglas de cálculo', () => {
  it('moneda, IVA y tarifas de la energía', () => {
    expect(VALORES.dolar.valor).toBe(40.188)
    expect(VALORES.real.valor).toBe(7.25)
    expect(VALORES.iva.valor).toBe(1.22)
    expect(VALORES['ute-simple-kwh'].valor).toBe(8.452)
    expect(VALORES['ute-doble-fuera-punta-kwh'].valor).toBe(4.771)
    expect(VALORES['ute-publica-ac-kwh'].valor).toBe(10.4)
    expect(VALORES['ute-publica-ac-cargo-base'].valor).toBe(54.8)
  })

  it('nafta, patente, seguro y depreciación', () => {
    expect(VALORES['nafta-super-litro'].valor).toBe(90.45)
    expect(VALORES['patente-electrico-0km'].valor).toBe(0.03)
    expect(VALORES['patente-nafta-0km'].valor).toBe(0.05)
    expect(VALORES['patente-nafta-usado'].valor).toBe(0.045)
    expect(VALORES['seguro-anual'].valor).toBe(16_625)
    expect(VALORES['depreciacion-0km'].valor).toBe(0.069)
    expect(VALORES['depreciacion-usado'].valor).toBe(0.1)
  })

  it('CA-10 el seguro y la depreciación no se presentan como verificados', () => {
    expect(VALORES['seguro-anual'].estado).not.toBe('verificado')
    expect(VALORES['depreciacion-0km'].estado).not.toBe('verificado')
    expect(VALORES['depreciacion-usado'].estado).not.toBe('verificado')
  })

  it('la carga pública vence el 31/12/2026 y lo dice su vigencia', () => {
    expect(VALORES['ute-publica-ac-kwh'].vigenteHasta).toBe('2026-12-31')
    expect(VALORES['ute-publica-ac-cargo-base'].vigenteHasta).toBe('2026-12-31')
  })

  it('el dólar es de Uruguay y es del 30/10/2026', () => {
    expect(VALORES.dolar.fuente?.pais).toBe('UY')
    expect(VALORES.dolar.fuente?.fechaDato).toBe('2026-10-30')
  })
})

describe('E-6 CA-10 fuentes oficiales', () => {
  const comoOficial = (id: IdValor) => (VALORES[id].fuente as { oficial?: unknown } | null)?.oficial

  it('toda fuente dice si es oficial con un booleano', () => {
    for (const id of IDS) {
      if (VALORES[id].estado === 'pendiente') continue
      expect(typeof comoOficial(id), id).toBe('boolean')
    }
  })

  it('la tarifa de UTE, la nafta, el dólar y la patente son de un organismo oficial', () => {
    for (const id of [
      'ute-simple-kwh',
      'ute-doble-fuera-punta-kwh',
      'nafta-super-litro',
      'dolar',
      'patente-electrico-0km',
    ] as const) {
      expect(comoOficial(id), id).toBe(true)
    }
  })

  it('una fuente oficial es siempre uruguaya y una de otro país nunca lo es', () => {
    for (const id of IDS) {
      const f = VALORES[id].fuente
      if (!f) continue
      if (comoOficial(id) === true) expect(f.pais, id).toBe('UY')
      if (f.pais !== 'UY') expect(comoOficial(id), id).toBe(false)
    }
  })

  it('la prensa y los sitios de seguros no son fuente oficial', () => {
    expect(comoOficial('seguro-anual')).toBe(false)
    expect(comoOficial('depreciacion-0km')).toBe(false)
    expect(comoOficial('ute-publica-ac-kwh')).toBe(false)
  })
})

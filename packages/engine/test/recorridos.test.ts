import { describe, expect, it } from 'vitest'
import {
  SEMANAS_POR_MES,
  kmDiaMaximo,
  kmPorMes,
  validarRecorridos,
  type Recorrido,
} from '../src/recorridos'

const ciudad = (km: number, vecesPorSemana: number, idaYVuelta = true): Recorrido => ({
  km,
  idaYVuelta,
  vecesPorSemana,
  tipo: 'ciudad',
})
const ruta = (km: number, vecesPorSemana: number, idaYVuelta = true): Recorrido => ({
  km,
  idaYVuelta,
  vecesPorSemana,
  tipo: 'ruta',
})

describe('R-01 km por mes', () => {
  it('constante de semanas por mes es 52 / 12', () => {
    expect(SEMANAS_POR_MES).toBeCloseTo(4.3333, 4)
  })

  it('E-1 CA-3 R-01 20 km, ida y vuelta, 5 por semana son 866,67 km/mes', () => {
    // 20 × 2 × 5 = 200 km por semana; 200 × 52 / 12 = 866,67
    const km = kmPorMes([ciudad(20, 5)])
    expect(km.total).toBeCloseTo(866.67, 2)
    expect(km.ciudad).toBeCloseTo(866.67, 2)
    expect(km.ruta).toBe(0)
  })

  it('E-3 R-01 separa ciudad y ruta y suma el total', () => {
    // ciudad: 866,67; ruta: 100 × 2 × 1 × 52 / 12 = 866,67
    const km = kmPorMes([ciudad(20, 5), ruta(100, 1)])
    expect(km.ciudad).toBeCloseTo(866.67, 2)
    expect(km.ruta).toBeCloseTo(866.67, 2)
    expect(km.total).toBeCloseTo(1733.33, 2)
  })

  it('R-01 un recorrido de solo ida cuenta la mitad que uno de ida y vuelta', () => {
    // 20 × 1 × 5 × 52 / 12 = 433,33
    expect(kmPorMes([ciudad(20, 5, false)]).total).toBeCloseTo(433.33, 2)
  })

  it('R-01 sin recorridos da cero', () => {
    expect(kmPorMes([])).toEqual({ ciudad: 0, ruta: 0, total: 0 })
  })

  it('R-01 el total es la suma de ciudad y ruta para cualquier combinación', () => {
    for (const km of [0.5, 7, 20, 160]) {
      for (const veces of [1, 3, 14]) {
        const r = kmPorMes([ciudad(km, veces), ruta(km * 2, veces, false)])
        expect(r.total).toBeCloseTo(r.ciudad + r.ruta, 9)
      }
    }
  })
})

describe('R-10 recorrido más largo del día', () => {
  it('E-11 R-10 160 km de ida y vuelta son 320 km en el día', () => {
    expect(kmDiaMaximo([ruta(160, 1)])).toBe(320)
  })

  it('R-10 toma el máximo entre los recorridos, no la suma', () => {
    // 20 × 2 = 40; 100 × 1 = 100; 30 × 2 = 60
    expect(kmDiaMaximo([ciudad(20, 5), ruta(100, 1, false), ciudad(30, 2)])).toBe(100)
  })

  it('R-10 un recorrido de solo ida cuenta una vez', () => {
    expect(kmDiaMaximo([ciudad(25, 3, false)])).toBe(25)
  })

  it('R-10 no depende de las veces por semana', () => {
    expect(kmDiaMaximo([ciudad(20, 1)])).toBe(kmDiaMaximo([ciudad(20, 14)]))
  })
})

describe('E-5 CA-11 validación de recorridos', () => {
  it('un recorrido válido no da errores', () => {
    expect(validarRecorridos([ciudad(20, 5)])).toEqual([])
  })

  it('E-5 distancia 0 marca el campo km del recorrido con el mensaje de la SPEC', () => {
    expect(validarRecorridos([ciudad(0, 5)])).toEqual([
      { indice: 0, campo: 'km', mensaje: 'La distancia tiene que ser mayor que 0 km.' },
    ])
  })

  it('E-5 distancia negativa o no numérica es inválida', () => {
    expect(validarRecorridos([ciudad(-3, 5)]).map((e) => e.campo)).toEqual(['km'])
    expect(validarRecorridos([ciudad(Number.NaN, 5)]).map((e) => e.campo)).toEqual(['km'])
  })

  it('E-5 15 veces por semana es inválido y marca vecesPorSemana', () => {
    const errores = validarRecorridos([ciudad(20, 15)])
    expect(errores).toHaveLength(1)
    expect(errores[0]).toMatchObject({ indice: 0, campo: 'vecesPorSemana' })
    expect(errores[0]?.mensaje).not.toBe('')
  })

  it('CA-11 límites de veces por semana: 1 y 14 valen; 0, 15 y 2,5 no', () => {
    expect(validarRecorridos([ciudad(20, 1)])).toEqual([])
    expect(validarRecorridos([ciudad(20, 14)])).toEqual([])
    for (const veces of [0, 15, 2.5, -1]) {
      expect(validarRecorridos([ciudad(20, veces)]).map((e) => e.campo)).toEqual(['vecesPorSemana'])
    }
  })

  it('límites de distancia: 2000 km vale y 2001 km no; el mínimo positivo vale', () => {
    expect(validarRecorridos([ciudad(2000, 1)])).toEqual([])
    expect(validarRecorridos([ciudad(2001, 1)]).map((e) => e.campo)).toEqual(['km'])
    expect(validarRecorridos([ciudad(0.1, 1)])).toEqual([])
  })

  it('un recorrido con los dos campos inválidos da dos errores', () => {
    expect(validarRecorridos([ciudad(0, 0)]).map((e) => e.campo)).toEqual(['km', 'vecesPorSemana'])
  })

  it('el índice apunta al recorrido que falla, no al primero', () => {
    const errores = validarRecorridos([ciudad(20, 5), ciudad(10, 3), ciudad(0, 3)])
    expect(errores).toHaveLength(1)
    expect(errores[0]?.indice).toBe(2)
  })

  it('X-3 CA-11 pasar de 2000 km dice qué corregir', () => {
    const errores = validarRecorridos([ciudad(2001, 1)])
    expect(errores[0]?.mensaje.trim()).not.toBe('')
  })
})

export interface Recorrido {
  km: number
  idaYVuelta: boolean
  vecesPorSemana: number
  tipo: 'ciudad' | 'ruta'
}
export interface KmMes {
  ciudad: number
  ruta: number
  total: number
}
export interface ErrorRecorrido {
  indice: number
  campo: 'km' | 'vecesPorSemana'
  mensaje: string
}

export const SEMANAS_POR_MES = 52 / 12

const KM_MAXIMO = 2000
const VECES_MINIMO = 1
const VECES_MAXIMO = 14

export function validarRecorridos(recorridos: readonly Recorrido[]): ErrorRecorrido[] {
  const errores: ErrorRecorrido[] = []
  recorridos.forEach((r, indice) => {
    if (!(r.km > 0)) {
      errores.push({ indice, campo: 'km', mensaje: 'La distancia tiene que ser mayor que 0 km.' })
    } else if (r.km > KM_MAXIMO) {
      errores.push({
        indice,
        campo: 'km',
        mensaje: 'La distancia no puede pasar de 2000 km.',
      })
    }
    if (
      !Number.isInteger(r.vecesPorSemana) ||
      r.vecesPorSemana < VECES_MINIMO ||
      r.vecesPorSemana > VECES_MAXIMO
    ) {
      errores.push({
        indice,
        campo: 'vecesPorSemana',
        mensaje: 'Las veces por semana tienen que ser un número entero de 1 a 14.',
      })
    }
  })
  return errores
}

// R-01
export function kmPorMes(recorridos: readonly Recorrido[]): KmMes {
  let ciudad = 0
  let ruta = 0
  for (const r of recorridos) {
    const kmMes = r.km * (r.idaYVuelta ? 2 : 1) * r.vecesPorSemana * SEMANAS_POR_MES
    if (r.tipo === 'ciudad') ciudad += kmMes
    else ruta += kmMes
  }
  return { ciudad, ruta, total: ciudad + ruta }
}

// R-10
export function kmDiaMaximo(recorridos: readonly Recorrido[]): number {
  return recorridos.reduce((max, r) => Math.max(max, r.km * (r.idaYVuelta ? 2 : 1)), 0)
}

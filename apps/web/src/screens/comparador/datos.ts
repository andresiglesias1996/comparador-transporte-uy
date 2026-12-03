import type {
  AutoCatalogo,
  Componente,
  ComparadorProps,
  CostoVista,
  Estado,
  FuenteValor,
  IdAuto,
  LugarCarga,
  RecorridoForm,
  RecomendacionVista,
  ResultadoVs,
} from './tipos'

/* Datos y cuentas de la SPEC-001 (R-01 a R-10), solo para armar los estados de la galería. */

const DOLAR = 40.188
const REAL = 7.25
const IVA = 1.22
const SEGURO_ANUAL = 16625
const NAFTA = 90.45

interface Def {
  id: IdAuto
  nombre: string
  tipo: 'electrico' | 'nafta'
  condicion: '0km' | 'usado'
  precioUsd: number
  alicuota: number
  tasa: number
  mant: 'BYD' | 'Onix'
  mantEstado: Estado
  consumoEstado: Estado
  consumoFuente: string
  consumo?: number
  bateria?: number
  autonomia?: number
  ciclo?: string
  kmlCiudad?: number
  kmlRuta?: number
  consumoTexto: string
  avisos: string[]
  precioFuente: string
  precioEstado: Estado
}

const DEFS: Def[] = [
  {
    id: 'byd-seagull-ev300',
    nombre: 'BYD Seagull EV300',
    tipo: 'electrico',
    condicion: '0km',
    precioUsd: 18990,
    alicuota: 0.03,
    tasa: 0.069,
    mant: 'BYD',
    mantEstado: 'secundario',
    consumoEstado: 'secundario',
    consumoFuente: 'Prensa uruguaya, sin ciclo de consumo',
    consumo: 9.4,
    bateria: 30.08,
    autonomia: 300,
    ciclo: 'CLTC',
    consumoTexto: '9,4 kWh/100 km',
    avisos: ['Consumo de fuente secundaria'],
    precioFuente: 'Autoblog, 0 km',
    precioEstado: 'verificado',
  },
  {
    id: 'byd-yuan-pro-gs',
    nombre: 'BYD Yuan Pro GS',
    tipo: 'electrico',
    condicion: '0km',
    precioUsd: 27990,
    alicuota: 0.03,
    tasa: 0.069,
    mant: 'BYD',
    mantEstado: 'aproximado',
    consumoEstado: 'secundario',
    consumoFuente: 'Prensa uruguaya, sin ciclo de consumo',
    consumo: 12.2,
    bateria: 45.12,
    autonomia: 380,
    ciclo: 'NEDC',
    consumoTexto: '12,2 kWh/100 km',
    avisos: ['Consumo de fuente secundaria', 'Mantenimiento aproximado'],
    precioFuente: 'Autoblog, 0 km',
    precioEstado: 'verificado',
  },
  {
    id: 'dongfeng-nammi-330',
    nombre: 'Dongfeng Nammi 330',
    tipo: 'electrico',
    condicion: '0km',
    precioUsd: 18990,
    alicuota: 0.03,
    tasa: 0.069,
    mant: 'BYD',
    mantEstado: 'aproximado',
    consumoEstado: 'por-revalidar',
    consumoFuente: 'Ficha homologada de Chile (6,7 km/kWh)',
    consumo: 14.93,
    bateria: 31.4,
    autonomia: 330,
    ciclo: 'CLTC',
    consumoTexto: '14,93 kWh/100 km',
    avisos: ['Consumo de Chile, por revalidar', 'Mantenimiento aproximado'],
    precioFuente: 'Autoblog, 0 km',
    precioEstado: 'verificado',
  },
  {
    id: 'chevrolet-onix-lt',
    nombre: 'Chevrolet Onix LT 1.0',
    tipo: 'nafta',
    condicion: '0km',
    precioUsd: 18990,
    alicuota: 0.05,
    tasa: 0.069,
    mant: 'Onix',
    mantEstado: 'por-revalidar',
    consumoEstado: 'por-revalidar',
    consumoFuente: 'PBEV 2026 de INMETRO (Brasil)',
    kmlCiudad: 13.7,
    kmlRuta: 17.7,
    consumoTexto: '13,7 / 17,7 km/l',
    avisos: ['Consumo y mantenimiento de Brasil, por revalidar'],
    precioFuente: 'Autoblog, 0 km',
    precioEstado: 'verificado',
  },
  {
    id: 'hyundai-hb20-comfort',
    nombre: 'Hyundai HB20 1.0 Comfort',
    tipo: 'nafta',
    condicion: '0km',
    precioUsd: 16990,
    alicuota: 0.05,
    tasa: 0.069,
    mant: 'Onix',
    mantEstado: 'aproximado',
    consumoEstado: 'por-revalidar',
    consumoFuente: 'PBEV 2026 de INMETRO (Brasil)',
    kmlCiudad: 13.3,
    kmlRuta: 15.4,
    consumoTexto: '13,3 / 15,4 km/l',
    avisos: ['Consumo de Brasil, por revalidar', 'Mantenimiento aproximado'],
    precioFuente: 'Autoblog, 0 km',
    precioEstado: 'verificado',
  },
  {
    id: 'renault-kwid-evolution',
    nombre: 'Renault Kwid Evolution 1.0 SCe',
    tipo: 'nafta',
    condicion: '0km',
    precioUsd: 14500,
    alicuota: 0.05,
    tasa: 0.069,
    mant: 'Onix',
    mantEstado: 'aproximado',
    consumoEstado: 'por-revalidar',
    consumoFuente: 'Ficha de Renault Argentina',
    kmlCiudad: 15.4,
    kmlRuta: 22.7,
    consumoTexto: '15,4 / 22,7 km/l',
    avisos: ['Consumo de Argentina, por revalidar', 'Mantenimiento aproximado'],
    precioFuente: 'Autoblog, 0 km',
    precioEstado: 'verificado',
  },
  {
    id: 'chevrolet-onix-usado',
    nombre: 'Chevrolet Onix usado 2018-2021',
    tipo: 'nafta',
    condicion: 'usado',
    precioUsd: 11495,
    alicuota: 0.045,
    tasa: 0.1,
    mant: 'Onix',
    mantEstado: 'por-revalidar',
    consumoEstado: 'por-revalidar',
    consumoFuente: 'PBEV 2026 de INMETRO (Brasil)',
    kmlCiudad: 13.7,
    kmlRuta: 17.7,
    consumoTexto: '13,7 / 17,7 km/l',
    avisos: ['Consumo y mantenimiento de Brasil, por revalidar', 'Precio: mediana de 48 avisos'],
    precioFuente: 'Mercado Libre, mediana de 48 avisos',
    precioEstado: 'secundario',
  },
]

const ORDEN: Estado[] = ['verificado', 'secundario', 'aproximado', 'por-revalidar', 'pendiente']
const peor = (...e: Estado[]): Estado =>
  e.reduce((a, b) => (ORDEN.indexOf(b) > ORDEN.indexOf(a) ? b : a))

export const CATALOGO: AutoCatalogo[] = DEFS.map((d) => ({
  id: d.id,
  nombre: d.nombre,
  tipo: d.tipo,
  condicion: d.condicion,
  precioUsd: d.precioUsd,
  consumo: d.consumoTexto,
  autonomia: d.autonomia === undefined ? undefined : `${String(d.autonomia)} km ${d.ciclo ?? ''}`,
  avisos: d.avisos,
}))

export function recorrido(
  km: string,
  veces: string,
  tipo: 'ciudad' | 'ruta' = 'ciudad',
  idaYVuelta = true,
  id = 'r1',
): RecorridoForm {
  return { id, km, idaYVuelta, vecesPorSemana: veces, tipo }
}
export const E1 = [recorrido('20', '5')]
export const E11 = [recorrido('160', '1', 'ruta')]

function costo(
  d: Def,
  km: { ciudad: number; ruta: number; total: number },
  lugar: LugarCarga,
  llega: boolean,
): CostoVista {
  let energia: number
  if (d.tipo === 'electrico') {
    const kwh = (km.total * (d.consumo ?? 0)) / 100
    energia =
      lugar === 'casa-simple'
        ? kwh * 8.452 * IVA
        : lugar === 'casa-doble'
          ? kwh * 4.771 * IVA
          : kwh * 10.4 + (kwh / (d.bateria ?? 1)) * 54.8
  } else {
    energia = (km.ciudad / (d.kmlCiudad ?? 1) + km.ruta / (d.kmlRuta ?? 1)) * NAFTA
  }
  const mantenimiento =
    d.mant === 'BYD' ? (km.total * 130 * DOLAR) / 20000 : (km.total * 4524 * REAL) / 60000
  const patente = ((d.precioUsd / IVA) * d.alicuota * DOLAR) / 12
  const seguro = SEGURO_ANUAL / 12
  const depreciacion = ((d.precioUsd * (1 - Math.pow(1 - d.tasa, 5))) / 60) * DOLAR
  const componentes = { energia, mantenimiento, patente, seguro, depreciacion }
  const tarifa =
    lugar === 'casa-simple'
      ? 'Tarifa simple de UTE (8,452 $/kWh + IVA)'
      : lugar === 'casa-doble'
        ? 'Doble horario de UTE (fuera de punta 4,771 $/kWh + IVA)'
        : 'Carga pública de UTE (10,4 $/kWh + 54,8 $ por carga)'
  const fuentes: FuenteValor[] = [
    {
      etiqueta: 'Precio',
      valor: `USD ${d.precioUsd.toLocaleString('es-UY')}`,
      fuente: d.precioFuente,
      fecha: d.condicion === 'usado' ? '2026-12-01' : '2026-12',
      estado: d.precioEstado,
    },
    {
      etiqueta: d.tipo === 'electrico' ? 'Consumo' : 'Consumo (ciudad / ruta)',
      valor: d.consumoTexto,
      fuente: d.consumoFuente,
      fecha: '2026-12-01',
      estado: d.consumoEstado,
    },
    {
      etiqueta: d.tipo === 'electrico' ? 'Tarifa de carga' : 'Nafta Súper',
      valor: d.tipo === 'electrico' ? tarifa : '90,45 $/l',
      fuente: d.tipo === 'electrico' ? 'UTE' : 'URSEA / ANCAP',
      fecha: '2026-12-01',
      estado: 'verificado',
    },
    {
      etiqueta: 'Mantenimiento',
      valor: d.mant === 'BYD' ? 'USD 130 cada 20.000 km' : 'R$ 4.524 cada 60.000 km',
      fuente:
        d.mant === 'BYD'
          ? d.mantEstado === 'aproximado'
            ? 'Service de BYD, usado como parecido'
            : 'Service de BYD'
          : d.mantEstado === 'aproximado'
            ? 'Services del Onix de Brasil, usado como parecido'
            : 'Services del Onix (Brasil)',
      fecha: '2026-12-01',
      estado: d.mantEstado,
    },
    {
      etiqueta: 'Patente',
      valor: `${String(d.alicuota * 100).replace('.', ',')} % del precio sin IVA`,
      fuente: 'SUCIVE',
      fecha: '2026-12-01',
      estado: 'verificado',
    },
    {
      etiqueta: 'Seguro',
      valor: '$ 16.625 por año',
      fuente: 'BSE, terceros completo',
      fecha: '2026-12-01',
      estado: 'secundario',
    },
    {
      etiqueta: 'Depreciación',
      valor: `${String(d.tasa * 100).replace('.', ',')} % anual`,
      fuente: 'Factores del comparador',
      fecha: '2026-12-01',
      estado: 'aproximado',
    },
    {
      etiqueta: 'Dólar',
      valor: '40,188 $',
      fuente: 'Interbancario',
      fecha: '2026-10-30',
      estado: 'verificado',
    },
  ]
  return {
    id: d.id,
    nombre: d.nombre,
    tipo: d.tipo,
    precioUsd: d.precioUsd,
    componentes,
    estados: {
      energia: peor('verificado', d.consumoEstado),
      mantenimiento: d.mantEstado,
      patente: 'verificado',
      seguro: 'secundario',
      depreciacion: 'aproximado',
    },
    total: energia + mantenimiento + patente + seguro + depreciacion,
    viabilidad:
      d.tipo === 'electrico'
        ? { llega, autonomiaKm: d.autonomia ?? 0, ciclo: d.ciclo ?? '' }
        : undefined,
    fuentes,
  }
}

function defDe(id: IdAuto): Def {
  const d = DEFS.find((x) => x.id === id)
  if (!d) throw new Error(`Auto desconocido: ${id}`)
  return d
}

export function resultado(
  a: IdAuto,
  b: IdAuto,
  rec: RecorridoForm[],
  lugar: LugarCarga,
): ResultadoVs {
  const sem = 52 / 12
  const km = { ciudad: 0, ruta: 0, total: 0 }
  let kmDiaMax = 0
  for (const r of rec) {
    const dia = Number(r.km) * (r.idaYVuelta ? 2 : 1)
    kmDiaMax = Math.max(kmDiaMax, dia)
    const mes = dia * Number(r.vecesPorSemana) * sem
    km[r.tipo] += mes
    km.total += mes
  }
  const da = defDe(a)
  const db = defDe(b)
  const ca = costo(da, km, lugar, da.autonomia ? kmDiaMax <= da.autonomia : true)
  const cb = costo(db, km, lugar, db.autonomia ? kmDiaMax <= db.autonomia : true)
  const [g, o] = ca.total <= cb.total ? [ca, cb] : [cb, ca]
  const comps = Object.keys(g.componentes) as Componente[]
  const mas = comps.reduce<Componente>(
    (m, c) => (o.componentes[c] - g.componentes[c] > o.componentes[m] - g.componentes[m] ? c : m),
    'energia',
  )
  const recomendacion: RecomendacionVista = {
    ganador: g.id,
    otro: o.id,
    diferenciaMes: o.total - g.total,
    diferenciaPorcentaje: (o.total - g.total) / g.total,
    parejos: (o.total - g.total) / g.total < 0.05,
    componenteQueMasPesa: mas,
  }
  return { kmMes: km, kmDiaMax, autos: [ca, cb], recomendacion }
}

export const noop = (): void => undefined
export const callbacks: Pick<
  ComparadorProps,
  | 'onTocarAuto'
  | 'onSacarLugar'
  | 'onCambiarRecorrido'
  | 'onAgregarRecorrido'
  | 'onQuitarRecorrido'
  | 'onCambiarCarga'
  | 'onAbrirAnterior'
> = {
  onTocarAuto: noop,
  onSacarLugar: noop,
  onCambiarRecorrido: noop,
  onAgregarRecorrido: noop,
  onQuitarRecorrido: noop,
  onCambiarCarga: noop,
  onAbrirAnterior: noop,
}

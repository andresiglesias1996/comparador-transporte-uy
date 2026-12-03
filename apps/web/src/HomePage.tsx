import {
  ANIOS_TENENCIA,
  CATALOGO,
  DATA_VERSION,
  VALORES,
  type Auto,
  type IdValor,
  type Valor,
} from '@ctu/data'
import {
  ENGINE_VERSION,
  costoAuto,
  kmDiaMaximo,
  kmPorMes,
  llegaSinCargar,
  recomendar,
  validarRecorridos,
  type AutoMotor,
  type KmMes,
  type Parametros,
  type Recorrido,
} from '@ctu/engine'
import { useState } from 'react'
import { autoMotor, parametrosDesdeDatos } from './parametros'
import { Comparador } from './screens/comparador/Comparador'
import type {
  AutoCatalogo,
  Componente,
  CostoVista,
  ErrorRecorrido,
  Estado,
  FuenteValor,
  IdAuto,
  LugarCarga,
  RecorridoForm,
  ResultadoVs,
  VsAnterior,
} from './screens/comparador/tipos'

const formato = new Intl.NumberFormat('es-UY', { maximumFractionDigits: 2 })
const formatoEntero = new Intl.NumberFormat('es-UY', { maximumFractionDigits: 0 })

const PAISES = { UY: 'Uruguay', BR: 'Brasil', AR: 'Argentina', CL: 'Chile' } as const

// Del más confiable al menos: el estado de un componente o de un total es el peor de los valores que usa.
const ORDEN_ESTADOS: readonly Estado[] = [
  'verificado',
  'secundario',
  'aproximado',
  'por-revalidar',
  'pendiente',
]

function peor(valores: readonly Valor[]): Estado {
  return valores.reduce<Estado>(
    (a, v) => (ORDEN_ESTADOS.indexOf(v.estado) > ORDEN_ESTADOS.indexOf(a) ? v.estado : a),
    'verificado',
  )
}

interface AutoConDatos {
  datos: Auto
  motor: AutoMotor | null
  faltan: string[]
}

const AUTOS: readonly AutoConDatos[] = CATALOGO.map((datos) => {
  const m = autoMotor(datos)
  return 'faltan' in m ? { datos, motor: null, faltan: m.faltan } : { datos, motor: m, faltan: [] }
})

function autoPorId(id: IdAuto): AutoConDatos {
  const a = AUTOS.find((x) => x.datos.id === id)
  if (!a) throw new Error(`Auto desconocido: ${id}`)
  return a
}

function montoMantenimiento(a: Auto): Valor {
  return 'monto' in a.mantenimiento ? a.mantenimiento.monto : a.mantenimiento
}

function avisosDe(a: Auto): string[] {
  const consumo =
    a.tipo === 'electrico' ? [a.consumoKwh100] : [a.kmPorLitroCiudad, a.kmPorLitroRuta]
  const valores = [
    { etiqueta: 'Precio', valor: a.precioUsd },
    ...consumo.map((valor) => ({ etiqueta: 'Consumo', valor })),
    { etiqueta: 'Mantenimiento', valor: montoMantenimiento(a) },
  ]
  const deOtroPais = new Map<string, string[]>()
  const aproximados: string[] = []
  for (const { etiqueta, valor } of valores) {
    if (valor.estado === 'por-revalidar' && valor.fuente) {
      const pais = PAISES[valor.fuente.pais]
      const etiquetas = deOtroPais.get(pais) ?? []
      if (!etiquetas.includes(etiqueta)) etiquetas.push(etiqueta)
      deOtroPais.set(pais, etiquetas)
    } else if (valor.estado === 'aproximado' && !aproximados.includes(`${etiqueta} aproximado`)) {
      aproximados.push(`${etiqueta} aproximado`)
    }
  }
  const avisosDePais = [...deOtroPais].map(
    ([pais, etiquetas]) => `${etiquetas.join(' y ')} de ${pais}, por revalidar`,
  )
  return [...avisosDePais, ...aproximados]
}

function consumoTexto(a: Auto): string {
  if (a.tipo === 'electrico') return `${formato.format(a.consumoKwh100.valor ?? 0)} kWh/100 km`
  return `${formato.format(a.kmPorLitroCiudad.valor ?? 0)} / ${formato.format(a.kmPorLitroRuta.valor ?? 0)} km/l`
}

const CATALOGO_VISTA: AutoCatalogo[] = AUTOS.map(({ datos: a, faltan }) => ({
  id: a.id,
  nombre: a.nombre,
  tipo: a.tipo,
  condicion: a.condicion,
  precioUsd: a.precioUsd.valor ?? 0,
  consumo: consumoTexto(a),
  autonomia:
    a.tipo === 'electrico'
      ? `${formatoEntero.format(a.autonomiaKm.valor ?? 0)} km ${a.autonomiaKm.ciclo}`
      : undefined,
  avisos: avisosDe(a),
  ...(faltan.length > 0 ? { faltan } : {}),
}))

function tarifaDeCarga(lugar: LugarCarga): { valores: Valor[]; texto: string } {
  switch (lugar) {
    case 'casa-simple':
      return {
        valores: [VALORES['ute-simple-kwh'], VALORES.iva],
        texto: 'Tarifa simple de UTE (8,452 $/kWh + IVA)',
      }
    case 'casa-doble':
      return {
        valores: [VALORES['ute-doble-fuera-punta-kwh'], VALORES.iva],
        texto: 'Doble horario de UTE (fuera de punta 4,771 $/kWh + IVA)',
      }
    case 'publica':
      return {
        valores: [VALORES['ute-publica-ac-kwh'], VALORES['ute-publica-ac-cargo-base']],
        texto: 'Carga pública de UTE (10,4 $/kWh + 54,8 $ por carga)',
      }
  }
}

function fuente(etiqueta: string, valor: string, v: Valor): FuenteValor {
  return {
    etiqueta,
    valor,
    fuente: v.fuente?.oficial ? v.fuente.nombre : null,
    fecha: v.fuente?.fechaDato ?? 'sin fecha',
    estado: v.estado,
  }
}

const porcentaje = (id: IdValor): string => `${formato.format((VALORES[id].valor ?? 0) * 100)} %`

function costoVista(
  auto: AutoConDatos & { motor: AutoMotor },
  km: KmMes,
  lugar: LugarCarga,
  kmDiaMax: number,
  p: Parametros,
): CostoVista {
  const a = auto.datos
  const c = costoAuto(auto.motor, km, lugar, p)
  const mantenimiento = 'monto' in a.mantenimiento ? a.mantenimiento : null
  const cotizacion = VALORES[mantenimiento?.moneda === 'BRL' ? 'real' : 'dolar']
  const nafta = VALORES['nafta-super-litro']
  const tarifa = a.tipo === 'electrico' ? tarifaDeCarga(lugar) : null

  // Solo cuenta el consumo que se usa: sin km de ruta, el consumo en ruta no afecta el total.
  const consumo =
    a.tipo === 'electrico'
      ? [a.consumoKwh100]
      : [...(km.ciudad > 0 ? [a.kmPorLitroCiudad] : []), ...(km.ruta > 0 ? [a.kmPorLitroRuta] : [])]
  const bateria = a.tipo === 'electrico' && lugar === 'publica' ? [a.bateriaKwh] : []

  const estados: Record<Componente, Estado> = {
    energia: peor([...consumo, ...(tarifa?.valores ?? [nafta]), ...bateria]),
    mantenimiento: peor([montoMantenimiento(a), cotizacion]),
    patente: peor([a.precioUsd, VALORES[a.alicuotaPatente], VALORES.iva, VALORES.dolar]),
    seguro: peor([VALORES['seguro-anual']]),
    depreciacion: peor([a.precioUsd, VALORES[a.tasaDepreciacion], VALORES.dolar]),
  }

  const fuentes: FuenteValor[] = [
    fuente('Precio', `USD ${formatoEntero.format(a.precioUsd.valor ?? 0)}`, a.precioUsd),
    fuente(
      a.tipo === 'electrico' ? 'Consumo' : 'Consumo (ciudad / ruta)',
      consumoTexto(a),
      a.tipo === 'electrico' ? a.consumoKwh100 : a.kmPorLitroCiudad,
    ),
    tarifa
      ? fuente('Tarifa de carga', tarifa.texto, tarifa.valores[0] ?? nafta)
      : fuente('Nafta Súper', `${formato.format(nafta.valor ?? 0)} $/l`, nafta),
    ...(mantenimiento
      ? [
          fuente(
            'Mantenimiento',
            `${mantenimiento.moneda === 'USD' ? 'USD' : 'R$'} ${formatoEntero.format(mantenimiento.monto.valor ?? 0)} cada ${formatoEntero.format(mantenimiento.cadaKm)} km`,
            mantenimiento.monto,
          ),
        ]
      : []),
    fuente(
      'Patente',
      `${porcentaje(a.alicuotaPatente)} del precio sin IVA`,
      VALORES[a.alicuotaPatente],
    ),
    fuente(
      'Seguro',
      `$ ${formatoEntero.format(VALORES['seguro-anual'].valor ?? 0)} por año`,
      VALORES['seguro-anual'],
    ),
    fuente('Depreciación', `${porcentaje(a.tasaDepreciacion)} anual`, VALORES[a.tasaDepreciacion]),
    fuente('Dólar', `${formato.format(VALORES.dolar.valor ?? 0)} $`, VALORES.dolar),
    ...(mantenimiento?.moneda === 'BRL'
      ? [fuente('Real', `${formato.format(cotizacion.valor ?? 0)} $`, cotizacion)]
      : []),
  ]

  return {
    id: a.id,
    nombre: a.nombre,
    tipo: a.tipo,
    precioUsd: a.precioUsd.valor ?? 0,
    componentes: c.componentes,
    estados,
    total: c.total,
    viabilidad:
      a.tipo === 'electrico'
        ? {
            llega: llegaSinCargar(kmDiaMax, a.autonomiaKm.valor ?? 0),
            autonomiaKm: a.autonomiaKm.valor ?? 0,
            ciclo: a.autonomiaKm.ciclo,
          }
        : undefined,
    fuentes,
  }
}

const esVacio = (r: RecorridoForm): boolean => r.km.trim() === '' && r.vecesPorSemana.trim() === ''
const esIncompleto = (r: RecorridoForm): boolean =>
  r.km.trim() === '' || r.vecesPorSemana.trim() === ''

// En Uruguay se escribe con coma decimal.
const aNumero = (texto: string): number => Number(texto.trim().replace(',', '.'))

function aRecorrido(r: RecorridoForm): Recorrido {
  return {
    km: aNumero(r.km),
    idaYVuelta: r.idaYVuelta,
    vecesPorSemana: aNumero(r.vecesPorSemana),
    tipo: r.tipo,
  }
}

// Un recorrido a medio cargar no es un error: solo no hay resultado hasta que se complete.
function validar(recorridos: readonly RecorridoForm[]): {
  errores: ErrorRecorrido[]
  validos: Recorrido[] | null
} {
  const cargados = recorridos.filter((r) => !esVacio(r))
  const completos = cargados.filter((r) => !esIncompleto(r))
  const errores = validarRecorridos(completos.map(aRecorrido)).map((e) => ({
    recorridoId: completos[e.indice]?.id ?? '',
    campo: e.campo,
    mensaje: e.mensaje,
  }))
  const hayResultado =
    errores.length === 0 && cargados.length > 0 && completos.length === cargados.length
  return { errores, validos: hayResultado ? completos.map(aRecorrido) : null }
}

function calcular(
  lugares: readonly [IdAuto | null, IdAuto | null],
  recorridos: readonly Recorrido[] | null,
  lugar: LugarCarga,
): ResultadoVs | null {
  const [idA, idB] = lugares
  if (idA === null || idB === null || recorridos === null) return null
  const a = autoPorId(idA)
  const b = autoPorId(idB)
  if (a.motor === null || b.motor === null) return null

  const p = parametrosDesdeDatos()
  const km = kmPorMes(recorridos)
  const kmDiaMax = kmDiaMaximo(recorridos)
  const ca = costoVista({ ...a, motor: a.motor }, km, lugar, kmDiaMax, p)
  const cb = costoVista({ ...b, motor: b.motor }, km, lugar, kmDiaMax, p)
  const r = recomendar(
    { auto: ca.id, componentes: ca.componentes, total: ca.total },
    { auto: cb.id, componentes: cb.componentes, total: cb.total },
  )
  const [ganador, otro] = r.ganador === ca.id ? [ca.id, cb.id] : [cb.id, ca.id]
  return {
    kmMes: km,
    kmDiaMax,
    autos: [ca, cb],
    recomendacion: {
      ganador,
      otro,
      diferenciaMes: r.diferenciaMes,
      diferenciaPorcentaje: r.diferenciaPorcentaje,
      parejos: r.parejos,
      componenteQueMasPesa: r.componenteQueMasPesa,
    },
  }
}

interface VsGuardado {
  id: string
  a: IdAuto
  b: IdAuto
}

// El mismo par en otro orden es el mismo vs.
const claveDe = (a: IdAuto, b: IdAuto): string => [a, b].sort().join('|')

function guardarVs(lista: VsGuardado[], vs: readonly [IdAuto | null, IdAuto | null]): VsGuardado[] {
  const [a, b] = vs
  if (a === null || b === null) return lista
  const clave = claveDe(a, b)
  return [...lista.filter((v) => claveDe(v.a, v.b) !== clave), { id: clave, a, b }]
}

const recorridoVacio = (id: string): RecorridoForm => ({
  id,
  km: '',
  idaYVuelta: true,
  vecesPorSemana: '',
  tipo: 'ciudad',
})

export function HomePage(): React.JSX.Element {
  const [lugares, setLugares] = useState<[IdAuto | null, IdAuto | null]>([null, null])
  const [recorridos, setRecorridos] = useState<RecorridoForm[]>([recorridoVacio('r1')])
  const [siguienteRecorrido, setSiguienteRecorrido] = useState(2)
  const [lugarCarga, setLugarCarga] = useState<LugarCarga>('casa-simple')
  const [anteriores, setAnteriores] = useState<VsGuardado[]>([])

  const { errores, validos } = validar(recorridos)
  const resultado = calcular(lugares, validos, lugarCarga)

  const [lugar1, lugar2] = lugares
  const claveActual = lugar1 !== null && lugar2 !== null ? claveDe(lugar1, lugar2) : null

  function tocarAuto(id: IdAuto): void {
    if (autoPorId(id).motor === null) return
    if (lugar1 === null) setLugares([id, lugar2])
    else if (lugar2 === null) setLugares([lugar1, id])
    else {
      setAnteriores(guardarVs(anteriores, lugares))
      setLugares([lugar1, id])
    }
  }

  function sacarLugar(lugar: 0 | 1): void {
    setAnteriores(guardarVs(anteriores, lugares))
    setLugares(lugar === 0 ? [null, lugar2] : [lugar1, null])
  }

  function abrirAnterior(id: string): void {
    const vs = anteriores.find((v) => v.id === id)
    if (!vs) return
    setAnteriores(guardarVs(anteriores, lugares).filter((v) => v.id !== id))
    setLugares([vs.a, vs.b])
  }

  function cambiarRecorrido(id: string, cambios: Partial<Omit<RecorridoForm, 'id'>>): void {
    setRecorridos(recorridos.map((r) => (r.id === id ? { ...r, ...cambios } : r)))
  }

  function agregarRecorrido(): void {
    setRecorridos([...recorridos, recorridoVacio(`r${String(siguienteRecorrido)}`)])
    setSiguienteRecorrido(siguienteRecorrido + 1)
  }

  // Siempre queda al menos un recorrido, vacío, para que la persona tenga dónde cargar el primero.
  function quitarRecorrido(id: string): void {
    const quedan = recorridos.filter((r) => r.id !== id)
    if (quedan.length > 0) {
      setRecorridos(quedan)
      return
    }
    setRecorridos([recorridoVacio(`r${String(siguienteRecorrido)}`)])
    setSiguienteRecorrido(siguienteRecorrido + 1)
  }

  const anterioresVista: VsAnterior[] = anteriores
    .filter((v) => claveDe(v.a, v.b) !== claveActual)
    .map((v) => ({ id: v.id, a: autoPorId(v.a).datos.nombre, b: autoPorId(v.b).datos.nombre }))

  return (
    <>
      <Comparador
        catalogo={CATALOGO_VISTA}
        lugares={lugares}
        recorridos={recorridos}
        errores={errores}
        lugarCarga={lugarCarga}
        resultado={resultado}
        anteriores={anterioresVista}
        anioTenencia={ANIOS_TENENCIA}
        onTocarAuto={tocarAuto}
        onSacarLugar={sacarLugar}
        onCambiarRecorrido={cambiarRecorrido}
        onAgregarRecorrido={agregarRecorrido}
        onQuitarRecorrido={quitarRecorrido}
        onCambiarCarga={setLugarCarga}
        onAbrirAnterior={abrirAnterior}
      />
      <footer className="mx-auto max-w-4xl px-4 pb-6 text-xs text-muted-foreground">{`Motor ${ENGINE_VERSION} · Datos ${DATA_VERSION}`}</footer>
    </>
  )
}

import type { Fuente, IdValor, Valor } from './valores'

export type IdAuto =
  | 'byd-seagull-ev300'
  | 'byd-yuan-pro-gs'
  | 'dongfeng-nammi-330'
  | 'chevrolet-onix-lt'
  | 'hyundai-hb20-comfort'
  | 'renault-kwid-evolution'
  | 'chevrolet-onix-usado'

interface AutoBase {
  id: IdAuto
  nombre: string
  condicion: '0km' | 'usado'
  precioUsd: Valor
  mantenimiento: { monto: Valor; cadaKm: number; moneda: 'USD' | 'BRL' } | Valor
  alicuotaPatente: IdValor
  tasaDepreciacion: IdValor
}

export interface AutoElectrico extends AutoBase {
  tipo: 'electrico'
  bateriaKwh: Valor
  consumoKwh100: Valor
  autonomiaKm: Valor & { ciclo: 'CLTC' | 'NEDC' | 'WLTP' }
}

export interface AutoNafta extends AutoBase {
  tipo: 'nafta'
  kmPorLitroCiudad: Valor
  kmPorLitroRuta: Valor
}

export type Auto = AutoElectrico | AutoNafta

const AUTOBLOG_PRECIOS: Fuente = {
  nombre: 'Autoblog, precios 0 km',
  url: 'https://www.autoblog.com.uy/p/precios-0km.html',
  fechaDato: '2026-12-01',
  pais: 'UY',
  oficial: false,
}

const AUTOBLOG_SEAGULL: Fuente = {
  nombre: 'Autoblog, lanzamiento BYD Seagull MY2025',
  url: 'https://www.autoblog.com.uy/2024/10/lanzamiento-byd-seagull-my2025.html',
  fechaDato: '2024-10-16',
  pais: 'UY',
  oficial: false,
}

const AUTOBLOG_YUAN_PRO: Fuente = {
  nombre: 'Autoblog, lanzamiento BYD Yuan Pro',
  url: 'https://www.autoblog.com.uy/2024/08/lanzamiento-byd-yuan-pro.html',
  fechaDato: '2024-08-07',
  pais: 'UY',
  oficial: false,
}

const AUTOBLOG_NAMMI: Fuente = {
  nombre: 'Autoblog, lanzamiento Nammi 330 (31,4 kWh)',
  url: 'https://www.autoblog.com.uy/2026/05/lanzamiento-dongfeng-nammi-330-314-kwh.html',
  fechaDato: '2026-05-18',
  pais: 'UY',
  oficial: false,
}

const FICHA_NAMMI_CHILE: Fuente = {
  nombre: 'Ficha técnica Dongfeng Nammi (Callegari, Chile)',
  url: 'https://callegari.cl/wp-content/uploads/2025/12/Ficha-Tecnica-Dongfeng-Nammi-Full-Lineup-L.pdf',
  fechaDato: '2025-12-01',
  pais: 'CL',
  oficial: false,
}

const INMETRO_PBEV: Fuente = {
  nombre: 'Tabla PBEV 2026 (INMETRO, Brasil)',
  url: 'https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf',
  fechaDato: '2026-02-27',
  pais: 'BR',
  oficial: false,
}

const RENAULT_ARGENTINA: Fuente = {
  nombre: 'Renault Argentina, ficha técnica del Kwid',
  url: 'https://www.renault.com.ar/automoviles/kwid-ice/motor.html',
  fechaDato: '2026-12-02',
  pais: 'AR',
  oficial: false,
}

const MERCADO_LIBRE_ONIX: Fuente = {
  nombre: 'Mercado Libre Uruguay, mediana de 48 avisos',
  url: 'https://autos.mercadolibre.com.uy/chevrolet/onix/2018-2021/',
  fechaDato: '2026-12-01',
  pais: 'UY',
  oficial: false,
}

const SERVICE_BYD: Fuente = {
  nombre: 'datosuruguay, mantenimiento de BYD',
  url: 'https://datosuruguay.com/autos-electricos/byd/experiencias/mantenimiento-y-fallas?page=3',
  fechaDato: '2026-12-01',
  pais: 'UY',
  oficial: false,
}

const SERVICE_ONIX_BRASIL: Fuente = {
  nombre: 'Trocando Marcha, revisión del Onix (Brasil)',
  url: 'https://trocandomarcha.com.br/revisao-do-onix-preco/',
  fechaDato: '2026-12-01',
  pais: 'BR',
  oficial: false,
}

function valor(
  descripcion: string,
  valor: number,
  unidad: string,
  fuente: Fuente,
  estado: Valor['estado'],
): Valor {
  return { descripcion, valor, unidad, fuente, vigenteDesde: null, vigenteHasta: null, estado }
}

const precio = (
  usd: number,
  fuente: Fuente = AUTOBLOG_PRECIOS,
  estado: Valor['estado'] = 'secundario',
) => valor('Precio', usd, 'USD', fuente, estado)

// Los autos parecidos comparten el plan de service; el estado 'aproximado' avisa que no es el de su modelo.
const mantenimientoByd = (estado: 'secundario' | 'aproximado') =>
  ({
    monto: valor('Service de BYD', 130, 'USD', SERVICE_BYD, estado),
    cadaKm: 20_000,
    moneda: 'USD',
  }) as const

const mantenimientoOnix = (estado: 'por-revalidar' | 'aproximado') =>
  ({
    monto: valor('Services del Onix de Brasil', 4524, 'R$', SERVICE_ONIX_BRASIL, estado),
    cadaKm: 60_000,
    moneda: 'BRL',
  }) as const

const kmPorLitro = (descripcion: string, v: number, fuente: Fuente) =>
  valor(descripcion, v, 'km/l', fuente, 'por-revalidar')

const CIUDAD = 'Consumo en ciudad'
const RUTA = 'Consumo en ruta'

export const CATALOGO: readonly Auto[] = [
  {
    id: 'byd-seagull-ev300',
    nombre: 'BYD Seagull EV300',
    tipo: 'electrico',
    condicion: '0km',
    precioUsd: precio(18_990),
    mantenimiento: mantenimientoByd('secundario'),
    alicuotaPatente: 'patente-electrico-0km',
    tasaDepreciacion: 'depreciacion-0km',
    bateriaKwh: valor('Batería', 30.08, 'kWh', AUTOBLOG_PRECIOS, 'secundario'),
    consumoKwh100: valor('Consumo', 9.4, 'kWh/100 km', AUTOBLOG_SEAGULL, 'secundario'),
    autonomiaKm: {
      ...valor('Autonomía declarada', 300, 'km', AUTOBLOG_SEAGULL, 'secundario'),
      ciclo: 'CLTC',
    },
  },
  {
    id: 'byd-yuan-pro-gs',
    nombre: 'BYD Yuan Pro GS',
    tipo: 'electrico',
    condicion: '0km',
    precioUsd: precio(27_990),
    mantenimiento: mantenimientoByd('aproximado'),
    alicuotaPatente: 'patente-electrico-0km',
    tasaDepreciacion: 'depreciacion-0km',
    bateriaKwh: valor('Batería', 45.12, 'kWh', AUTOBLOG_YUAN_PRO, 'secundario'),
    consumoKwh100: valor('Consumo', 12.2, 'kWh/100 km', AUTOBLOG_YUAN_PRO, 'secundario'),
    autonomiaKm: {
      ...valor('Autonomía declarada', 380, 'km', AUTOBLOG_YUAN_PRO, 'secundario'),
      ciclo: 'NEDC',
    },
  },
  {
    id: 'dongfeng-nammi-330',
    nombre: 'Dongfeng Nammi 330',
    tipo: 'electrico',
    condicion: '0km',
    precioUsd: precio(18_990),
    mantenimiento: mantenimientoByd('aproximado'),
    alicuotaPatente: 'patente-electrico-0km',
    tasaDepreciacion: 'depreciacion-0km',
    bateriaKwh: valor('Batería', 31.4, 'kWh', AUTOBLOG_NAMMI, 'secundario'),
    // La ficha de Chile da 6,7 km/kWh; se guarda ese dato y no su redondeo en kWh/100 km.
    consumoKwh100: valor(
      'Consumo (6,7 km/kWh)',
      100 / 6.7,
      'kWh/100 km',
      FICHA_NAMMI_CHILE,
      'por-revalidar',
    ),
    autonomiaKm: {
      ...valor('Autonomía declarada', 330, 'km', AUTOBLOG_NAMMI, 'secundario'),
      ciclo: 'CLTC',
    },
  },
  {
    id: 'chevrolet-onix-lt',
    nombre: 'Chevrolet Onix LT 1.0',
    tipo: 'nafta',
    condicion: '0km',
    precioUsd: precio(18_990),
    mantenimiento: mantenimientoOnix('por-revalidar'),
    alicuotaPatente: 'patente-nafta-0km',
    tasaDepreciacion: 'depreciacion-0km',
    kmPorLitroCiudad: kmPorLitro(CIUDAD, 13.7, INMETRO_PBEV),
    kmPorLitroRuta: kmPorLitro(RUTA, 17.7, INMETRO_PBEV),
  },
  {
    id: 'hyundai-hb20-comfort',
    nombre: 'Hyundai HB20 1.0 Comfort',
    tipo: 'nafta',
    condicion: '0km',
    precioUsd: precio(16_990),
    mantenimiento: mantenimientoOnix('aproximado'),
    alicuotaPatente: 'patente-nafta-0km',
    tasaDepreciacion: 'depreciacion-0km',
    kmPorLitroCiudad: kmPorLitro(CIUDAD, 13.3, INMETRO_PBEV),
    kmPorLitroRuta: kmPorLitro(RUTA, 15.4, INMETRO_PBEV),
  },
  {
    id: 'renault-kwid-evolution',
    nombre: 'Renault Kwid Evolution 1.0 SCe',
    tipo: 'nafta',
    condicion: '0km',
    precioUsd: precio(14_500),
    mantenimiento: mantenimientoOnix('aproximado'),
    alicuotaPatente: 'patente-nafta-0km',
    tasaDepreciacion: 'depreciacion-0km',
    kmPorLitroCiudad: kmPorLitro(CIUDAD, 15.4, RENAULT_ARGENTINA),
    kmPorLitroRuta: kmPorLitro(RUTA, 22.7, RENAULT_ARGENTINA),
  },
  {
    id: 'chevrolet-onix-usado',
    nombre: 'Chevrolet Onix usado 2018-2021',
    tipo: 'nafta',
    condicion: 'usado',
    precioUsd: precio(11_495, MERCADO_LIBRE_ONIX, 'aproximado'),
    mantenimiento: mantenimientoOnix('por-revalidar'),
    alicuotaPatente: 'patente-nafta-usado',
    tasaDepreciacion: 'depreciacion-usado',
    kmPorLitroCiudad: kmPorLitro(CIUDAD, 13.7, INMETRO_PBEV),
    kmPorLitroRuta: kmPorLitro(RUTA, 17.7, INMETRO_PBEV),
  },
]

export const ANIOS_TENENCIA = 5

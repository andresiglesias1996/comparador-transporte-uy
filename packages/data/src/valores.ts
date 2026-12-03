export type Estado = 'verificado' | 'secundario' | 'aproximado' | 'por-revalidar' | 'pendiente'

export interface Fuente {
  nombre: string
  url: string
  fechaDato: string
  pais: 'UY' | 'BR' | 'AR' | 'CL'
  // Organismo público uruguayo: la web muestra su nombre; las demás fuentes no se nombran.
  oficial: boolean
}

export interface Valor {
  descripcion: string
  valor: number | null
  unidad: string
  fuente: Fuente | null
  vigenteDesde: string | null
  vigenteHasta: string | null
  estado: Estado
}

export type IdValor =
  | 'dolar'
  | 'real'
  | 'iva'
  | 'ute-simple-kwh'
  | 'ute-doble-fuera-punta-kwh'
  | 'ute-publica-ac-kwh'
  | 'ute-publica-ac-cargo-base'
  | 'nafta-super-litro'
  | 'patente-electrico-0km'
  | 'patente-nafta-0km'
  | 'patente-nafta-usado'
  | 'seguro-anual'
  | 'depreciacion-0km'
  | 'depreciacion-usado'

const DGI_COTIZACIONES: Fuente = {
  nombre: 'DGI, cotizaciones interbancarias',
  url: 'https://www.gub.uy/direccion-general-impositiva/datos-y-estadisticas/datos/cotizaciones-interbancarias',
  fechaDato: '2026-10-30',
  pais: 'UY',
  oficial: true,
}

const UTE_DECRETO: Fuente = {
  nombre: 'Decreto 339/2025 (IMPO), tarifas de UTE',
  url: 'https://www.impo.com.uy/bases/decretos/339-2025',
  fechaDato: '2026-01-01',
  pais: 'UY',
  oficial: true,
}

const UTE_PUBLICA: Fuente = {
  nombre: 'El Observador, carga pública de UTE',
  url: 'https://www.elobservador.com.uy/ute-aplico-un-nuevo-ajuste-el-precio-la-carga-vehiculos-electricos-la-red-publica-n6030591',
  fechaDato: '2026-01-10',
  pais: 'UY',
  oficial: false,
}

const MIEM_PATENTE: Fuente = {
  nombre: 'MIEM, beneficios aplicables a los vehículos eléctricos',
  url: 'https://www.gub.uy/ministerio-industria-energia-mineria/politicas-y-gestion/otros-beneficios-aplicables-ve',
  fechaDato: '2026-01-01',
  pais: 'UY',
  oficial: true,
}

const CUANTO_ME_CUESTA_SEGURO: Fuente = {
  nombre: 'Cuánto me cuesta, seguro de auto',
  url: 'https://cuantomecuesta.com/uy/seguro-automotor/',
  fechaDato: '2026-04-01',
  pais: 'UY',
  oficial: false,
}

const CUANTO_ME_CUESTA_AUTO: Fuente = {
  nombre: 'Cuánto me cuesta, comprar auto',
  url: 'https://cuantomecuesta.com/uy/comprar-auto/',
  fechaDato: '2026-04-01',
  pais: 'UY',
  oficial: false,
}

export const VALORES: Record<IdValor, Valor & { id: IdValor }> = {
  dolar: {
    id: 'dolar',
    descripcion: 'Dólar interbancario',
    valor: 40.188,
    unidad: '$/USD',
    fuente: DGI_COTIZACIONES,
    vigenteDesde: '2026-10-30',
    vigenteHasta: null,
    estado: 'verificado',
  },
  real: {
    id: 'real',
    descripcion: 'Real brasileño',
    valor: 7.25,
    unidad: '$/R$',
    fuente: {
      nombre: 'exchangerate.guru, BRL a UYU',
      url: 'https://exchangerate.guru/brl/uyu/',
      fechaDato: '2026-11-12',
      pais: 'UY',
      oficial: false,
    },
    vigenteDesde: '2026-11-12',
    vigenteHasta: null,
    estado: 'aproximado',
  },
  iva: {
    id: 'iva',
    descripcion: 'IVA, tasa básica (1 + 22 %)',
    valor: 1.22,
    unidad: 'factor',
    fuente: {
      nombre: 'DGI, impuesto al valor agregado',
      url: 'https://www.gub.uy/direccion-general-impositiva',
      fechaDato: '2026-12-03',
      pais: 'UY',
      oficial: true,
    },
    vigenteDesde: null,
    vigenteHasta: null,
    estado: 'verificado',
  },
  'ute-simple-kwh': {
    id: 'ute-simple-kwh',
    descripcion: 'Tarifa residencial simple de UTE, tramo de 101 a 600 kWh (sin IVA)',
    valor: 8.452,
    unidad: '$/kWh',
    fuente: UTE_DECRETO,
    vigenteDesde: '2026-01-01',
    vigenteHasta: null,
    estado: 'verificado',
  },
  'ute-doble-fuera-punta-kwh': {
    id: 'ute-doble-fuera-punta-kwh',
    descripcion: 'Tarifa residencial doble horario de UTE, fuera de punta (sin IVA)',
    valor: 4.771,
    unidad: '$/kWh',
    fuente: UTE_DECRETO,
    vigenteDesde: '2026-01-01',
    vigenteHasta: null,
    estado: 'verificado',
  },
  'ute-publica-ac-kwh': {
    id: 'ute-publica-ac-kwh',
    descripcion: 'Carga pública de UTE en corriente alterna',
    valor: 10.4,
    unidad: '$/kWh',
    fuente: UTE_PUBLICA,
    vigenteDesde: '2026-01-10',
    vigenteHasta: '2026-12-31',
    estado: 'secundario',
  },
  'ute-publica-ac-cargo-base': {
    id: 'ute-publica-ac-cargo-base',
    descripcion: 'Cargo base por carga pública de UTE en corriente alterna',
    valor: 54.8,
    unidad: '$/carga',
    fuente: UTE_PUBLICA,
    vigenteDesde: '2026-01-10',
    vigenteHasta: '2026-12-31',
    estado: 'secundario',
  },
  'nafta-super-litro': {
    id: 'nafta-super-litro',
    descripcion: 'Nafta Súper',
    valor: 90.45,
    unidad: '$/l',
    fuente: {
      nombre: 'Presidencia, precios de combustibles (URSEA y ANCAP)',
      url: 'https://www.gub.uy/presidencia/comunicacion/noticias/combustibles-ejecutivo-continua-estrategia-amortiguacion-fija-precios-debajo',
      fechaDato: '2026-09-30',
      pais: 'UY',
      oficial: true,
    },
    vigenteDesde: '2026-10-01',
    vigenteHasta: null,
    estado: 'verificado',
  },
  'patente-electrico-0km': {
    id: 'patente-electrico-0km',
    descripcion: 'Patente de un eléctrico 0 km, sobre el valor sin IVA',
    valor: 0.03,
    unidad: 'alícuota',
    fuente: MIEM_PATENTE,
    vigenteDesde: '2026-01-01',
    vigenteHasta: '2026-12-31',
    estado: 'verificado',
  },
  'patente-nafta-0km': {
    id: 'patente-nafta-0km',
    descripcion: 'Patente de un auto a nafta 0 km, sobre el valor sin IVA',
    valor: 0.05,
    unidad: 'alícuota',
    fuente: MIEM_PATENTE,
    vigenteDesde: '2026-01-01',
    vigenteHasta: '2026-12-31',
    estado: 'verificado',
  },
  'patente-nafta-usado': {
    id: 'patente-nafta-usado',
    descripcion: 'Patente de un auto a nafta usado, sobre el valor sin IVA',
    valor: 0.045,
    unidad: 'alícuota',
    fuente: MIEM_PATENTE,
    vigenteDesde: '2026-01-01',
    vigenteHasta: '2026-12-31',
    estado: 'verificado',
  },
  'seguro-anual': {
    id: 'seguro-anual',
    descripcion: 'Seguro de terceros completo (BSE), referencia nacional',
    valor: 16_625,
    unidad: '$/año',
    fuente: CUANTO_ME_CUESTA_SEGURO,
    vigenteDesde: null,
    vigenteHasta: null,
    estado: 'aproximado',
  },
  'depreciacion-0km': {
    id: 'depreciacion-0km',
    descripcion: 'Pérdida de valor anual de un 0 km (70 % del precio a los 5 años)',
    valor: 0.069,
    unidad: 'tasa anual',
    fuente: CUANTO_ME_CUESTA_AUTO,
    vigenteDesde: null,
    vigenteHasta: null,
    estado: 'aproximado',
  },
  'depreciacion-usado': {
    id: 'depreciacion-usado',
    descripcion: 'Pérdida de valor anual de un usado (45 % del precio a los 8 años)',
    valor: 0.1,
    unidad: 'tasa anual',
    fuente: CUANTO_ME_CUESTA_AUTO,
    vigenteDesde: null,
    vigenteHasta: null,
    estado: 'aproximado',
  },
}

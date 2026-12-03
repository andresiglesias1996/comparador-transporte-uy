import type { EntradaGaleria } from '../../galeria/tipos'
import { Comparador } from './Comparador'
import { CATALOGO, E1, E11, callbacks, recorrido, resultado } from './datos'
import type { ComparadorProps, IdAuto, LugarCarga, RecorridoForm } from './tipos'

const SEAGULL: IdAuto = 'byd-seagull-ev300'
const ONIX: IdAuto = 'chevrolet-onix-lt'
const YUAN: IdAuto = 'byd-yuan-pro-gs'
const KWID: IdAuto = 'renault-kwid-evolution'
const USADO: IdAuto = 'chevrolet-onix-usado'

const base: ComparadorProps = {
  catalogo: CATALOGO,
  lugares: [null, null],
  recorridos: [recorrido('', '')],
  errores: [],
  lugarCarga: 'casa-simple',
  resultado: null,
  anteriores: [],
  anioTenencia: 5,
  ...callbacks,
}

function vs(
  a: IdAuto,
  b: IdAuto,
  rec: RecorridoForm[] = E1,
  lugar: LugarCarga = 'casa-simple',
): ComparadorProps {
  return {
    ...base,
    lugares: [a, b],
    recorridos: rec,
    lugarCarga: lugar,
    resultado: resultado(a, b, rec, lugar),
  }
}

export const galeria: EntradaGaleria<ComparadorProps> = {
  titulo: 'Comparador',
  componente: Comparador,
  estados: {
    catalogo: base,
    'un-auto': { ...base, lugares: [SEAGULL, null] },
    'vs-sin-recorridos': { ...base, lugares: [SEAGULL, ONIX] },
    'vs-resultado': vs(SEAGULL, ONIX),
    'vs-electricos': vs(SEAGULL, YUAN),
    'vs-carga-publica': vs(SEAGULL, ONIX, E1, 'publica'),
    'vs-no-llega': vs(SEAGULL, YUAN, E11),
    'vs-parejos': vs(KWID, USADO),
    'varios-vs': {
      ...vs(SEAGULL, ONIX),
      anteriores: [
        { id: 'v1', a: 'BYD Seagull EV300', b: 'BYD Yuan Pro GS' },
        { id: 'v2', a: 'Renault Kwid Evolution 1.0 SCe', b: 'Chevrolet Onix usado 2018-2021' },
        { id: 'v3', a: 'BYD Seagull EV300', b: 'Hyundai HB20 1.0 Comfort' },
      ],
    },
    'error-validacion': {
      ...base,
      lugares: [SEAGULL, ONIX],
      recorridos: [recorrido('0', '5')],
      errores: [
        { recorridoId: 'r1', campo: 'km', mensaje: 'La distancia tiene que ser mayor que 0 km.' },
      ],
    },
  },
}

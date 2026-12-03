import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { violacionesA11y } from '../../../test/axe'
import { Comparador } from './Comparador'
import { galeria } from './Comparador.states'
import type { ComparadorProps } from './tipos'

const SEAGULL = 'BYD Seagull EV300'
const YUAN = 'BYD Yuan Pro GS'
const ONIX = 'Chevrolet Onix LT 1.0'
const KWID = 'Renault Kwid Evolution 1.0 SCe'

function estado(clave: string): ComparadorProps {
  const e = galeria.estados[clave]
  if (!e) throw new Error(`falta el estado ${clave}`)
  return e
}

function renderEstado(clave: string, cambios: Partial<ComparadorProps> = {}) {
  return render(<Comparador {...estado(clave)} {...cambios} />)
}

function catalogo() {
  return within(screen.getByRole('region', { name: /Catálogo/ }))
}

function celdasDe(fila: RegExp) {
  return within(screen.getByRole('row', { name: fila })).getAllByRole('cell')
}

const CLAVES = [
  'catalogo',
  'un-auto',
  'vs-sin-recorridos',
  'vs-resultado',
  'vs-electricos',
  'vs-carga-publica',
  'vs-no-llega',
  'vs-parejos',
  'varios-vs',
  'error-validacion',
]

describe('E-14 cada estado de la galería', () => {
  it('la galería tiene las diez claves de la SPEC', () => {
    expect(Object.keys(galeria.estados).sort()).toEqual([...CLAVES].sort())
  })

  it('catalogo: nada elegido, dos lugares libres y los siete autos con sus datos', () => {
    renderEstado('catalogo')
    expect(
      screen.getByRole('heading', { level: 1, name: '¿Qué auto te conviene?' }),
    ).toBeInTheDocument()
    expect(screen.getAllByText('Tocá un auto de la lista')).toHaveLength(2)
    expect(catalogo().getAllByRole('button')).toHaveLength(7)
    expect(screen.queryByText(/Te conviene/)).toBeNull()
  })

  it('CA-1 el catálogo muestra tipo, condición, precio, consumo y autonomía con ciclo', () => {
    renderEstado('catalogo')
    const seagull = catalogo().getByRole('button', { name: new RegExp(`^${SEAGULL}`) })
    expect(seagull).toHaveTextContent('Eléctrico')
    expect(seagull).toHaveTextContent('0 km')
    expect(seagull).toHaveTextContent('USD 18.990')
    expect(seagull).toHaveTextContent('9,4 kWh/100 km')
    expect(seagull).toHaveTextContent('300 km CLTC')
    const usado = catalogo().getByRole('button', { name: /^Chevrolet Onix usado 2018-2021/ })
    expect(usado).toHaveTextContent('Nafta')
    expect(usado).toHaveTextContent('Usado')
    expect(usado).toHaveTextContent('USD 11.495')
    expect(usado).toHaveTextContent('13,7 / 17,7 km/l')
  })

  it('un-auto: el Seagull en el lugar 1 y el lugar 2 libre', () => {
    renderEstado('un-auto')
    expect(screen.getByRole('button', { name: `Sacar ${SEAGULL} del lugar 1` })).toBeInTheDocument()
    expect(screen.getAllByText('Tocá un auto de la lista')).toHaveLength(1)
    expect(screen.queryByText(/Te conviene/)).toBeNull()
  })

  it('vs-sin-recorridos: pide cargar el primer recorrido y no muestra resultados', () => {
    renderEstado('vs-sin-recorridos')
    expect(screen.getByText('Cargá tu primer recorrido')).toBeInTheDocument()
    expect(screen.queryByText(/Te conviene/)).toBeNull()
    expect(screen.queryByRole('table')).toBeNull()
  })

  it('vs-resultado: recomienda el Seagull, con km por mes, totales y desglose', () => {
    renderEstado('vs-resultado')
    expect(screen.getByText(`Te conviene el ${SEAGULL}`)).toBeInTheDocument()
    expect(screen.getByText(/866,67 km por mes/)).toBeInTheDocument()
    const totales = within(screen.getByRole('list', { name: 'Total por mes de cada auto' }))
    expect(totales.getByText(/\$ 7\.839/)).toBeInTheDocument()
    expect(totales.getByText(/\$ 14\.011/)).toBeInTheDocument()
    for (const fila of [
      /Energía o nafta/,
      /Mantenimiento/,
      /Patente/,
      /Seguro/,
      /Depreciación/,
      /Total por mes/,
    ]) {
      expect(screen.getByRole('row', { name: fila })).toBeInTheDocument()
    }
  })

  it('vs-resultado: el supuesto de 5 años con el auto se dice en la pantalla', () => {
    renderEstado('vs-resultado')
    expect(screen.getByText(/5 años/)).toBeInTheDocument()
  })

  it('vs-electricos: los dos eléctricos llegan y se pide dónde se carga', () => {
    renderEstado('vs-electricos')
    expect(screen.getByText(`El ${SEAGULL} llega`)).toBeInTheDocument()
    expect(screen.getByText(`El ${YUAN} llega`)).toBeInTheDocument()
    expect(screen.getByRole('group', { name: /Dónde cargás el eléctrico/ })).toBeInTheDocument()
  })

  it('vs-carga-publica: queda marcado el cargador público', () => {
    renderEstado('vs-carga-publica')
    expect(screen.getByRole('radio', { name: 'Cargador público' })).toBeChecked()
  })

  it('vs-no-llega: avisa que el Seagull no llega y que la autonomía real suele ser menor', () => {
    renderEstado('vs-no-llega')
    expect(screen.getByText(`El ${SEAGULL} no llega sin cargar en el camino`)).toBeInTheDocument()
    expect(screen.getByText(`El ${YUAN} llega`)).toBeInTheDocument()
    expect(screen.getAllByText(/La autonomía real suele ser menor/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/CLTC/).length).toBeGreaterThan(0)
  })

  it('vs-parejos: dice que están parejos y que el Kwid gana en nafta', () => {
    renderEstado('vs-parejos')
    expect(screen.getByText('Están parejos')).toBeInTheDocument()
    expect(screen.getByText(new RegExp(`${KWID} gana en nafta`))).toBeInTheDocument()
    expect(screen.getByText(/2,5 %/)).toBeInTheDocument()
  })

  it('varios-vs: la lista de vs anteriores tiene tres para volver', () => {
    renderEstado('varios-vs')
    const lista = within(screen.getByRole('navigation', { name: 'Tus vs anteriores' }))
    expect(lista.getAllByRole('button')).toHaveLength(3)
  })

  it('error-validacion: marca la distancia, explica qué corregir y no calcula', () => {
    renderEstado('error-validacion')
    expect(screen.getByText('La distancia tiene que ser mayor que 0 km.')).toBeInTheDocument()
    expect(screen.getByText('Corregí los recorridos para ver el resultado')).toBeInTheDocument()
    expect(screen.getByLabelText('Distancia (km)')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.queryByText(/Te conviene/)).toBeNull()
    expect(screen.queryByRole('table')).toBeNull()
  })
})

describe('E-15 CE-7 accesibilidad', () => {
  for (const clave of ['catalogo', 'vs-resultado', 'error-validacion']) {
    it(`${clave}: sin violaciones de axe`, async () => {
      const { container } = renderEstado(clave)
      expect(await violacionesA11y(container)).toEqual([])
    })
  }

  it('cada campo de un recorrido tiene su etiqueta', () => {
    renderEstado('vs-resultado')
    expect(screen.getByLabelText('Distancia (km)')).toBeInTheDocument()
    expect(screen.getByLabelText('Veces por semana')).toBeInTheDocument()
    expect(screen.getByRole('switch', { name: 'Ida y vuelta' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Ciudad' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Ruta' })).toBeInTheDocument()
  })
})

describe('E-16 CE-6 tocar un auto avisa a la web', () => {
  it('con los dos lugares llenos, tocar un tercer auto llama a onTocarAuto con su id', () => {
    const onTocarAuto = vi.fn()
    const onSacarLugar = vi.fn()
    renderEstado('vs-resultado', { onTocarAuto, onSacarLugar })
    fireEvent.click(catalogo().getByRole('button', { name: /^Hyundai HB20 1\.0 Comfort/ }))
    expect(onTocarAuto).toHaveBeenCalledExactlyOnceWith('hyundai-hb20-comfort')
    expect(onSacarLugar).not.toHaveBeenCalled()
  })

  it('tocar un auto ya elegido lo saca de su lugar en vez de elegirlo otra vez', () => {
    const onTocarAuto = vi.fn()
    const onSacarLugar = vi.fn()
    renderEstado('vs-resultado', { onTocarAuto, onSacarLugar })
    fireEvent.click(catalogo().getByRole('button', { name: new RegExp(`^${ONIX}`) }))
    expect(onSacarLugar).toHaveBeenCalledExactlyOnceWith(1)
    expect(onTocarAuto).not.toHaveBeenCalled()
  })

  it('CA-9 tocar un vs anterior llama a onAbrirAnterior con su id', () => {
    const onAbrirAnterior = vi.fn()
    renderEstado('varios-vs', { onAbrirAnterior })
    fireEvent.click(screen.getByRole('button', { name: `${SEAGULL} vs Hyundai HB20 1.0 Comfort` }))
    expect(onAbrirAnterior).toHaveBeenCalledExactlyOnceWith('v3')
  })
})

describe('E-17 CE-5 CA-10 avisos junto al número', () => {
  const AVISO = /por revalidar|aproximado|falta el dato/

  it('la nafta y el total del Onix llevan "por revalidar"', () => {
    renderEstado('vs-resultado')
    const energia = celdasDe(/Energía o nafta/)
    const total = celdasDe(/Total por mes/)
    expect(energia[1]).toHaveTextContent('por revalidar')
    expect(total[1]).toHaveTextContent('por revalidar')
  })

  it('el mantenimiento del Onix también lleva el aviso', () => {
    renderEstado('vs-resultado')
    expect(celdasDe(/Mantenimiento/)[1]).toHaveTextContent('por revalidar')
  })

  it('ningún valor secundario lleva insignia: ni la energía ni el seguro del Seagull', () => {
    renderEstado('vs-resultado')
    expect(celdasDe(/Energía o nafta/)[0]).not.toHaveTextContent(AVISO)
    expect(celdasDe(/Seguro/)[0]).not.toHaveTextContent(AVISO)
  })

  it('un valor verificado tampoco: la patente de los dos', () => {
    renderEstado('vs-resultado')
    for (const c of celdasDe(/Patente/)) expect(c).not.toHaveTextContent(AVISO)
  })

  it('el mantenimiento aproximado del Yuan Pro lleva el aviso "aproximado"', () => {
    renderEstado('vs-electricos')
    expect(celdasDe(/Mantenimiento/)[1]).toHaveTextContent('aproximado')
  })

  it('E-6 CA-10 el catálogo avisa los datos de otro país junto a cada auto', () => {
    renderEstado('catalogo')
    const onix = catalogo().getByRole('button', { name: new RegExp(`^${ONIX}`) })
    expect(onix).toHaveTextContent(/Brasil, por revalidar/)
    const nammi = catalogo().getByRole('button', { name: /^Dongfeng Nammi 330/ })
    expect(nammi).toHaveTextContent(/Chile, por revalidar/)
    expect(nammi).toHaveTextContent(/Mantenimiento aproximado/)
  })

  it('E-6 CA-10 cada valor usado muestra su fuente, su fecha y su estado', () => {
    const { container } = renderEstado('vs-resultado')
    const detalle = container.querySelector('details')
    if (!detalle) throw new Error('falta el detalle de fuentes')
    const filas = within(detalle).getAllByRole('listitem')
    expect(filas.length).toBeGreaterThan(0)
    for (const fila of filas) {
      expect(fila.textContent).toMatch(/\d{4}-\d{2}/)
      expect(fila.textContent).toMatch(/verificado|secundario|aproximado|por-revalidar|pendiente/)
    }
  })
})

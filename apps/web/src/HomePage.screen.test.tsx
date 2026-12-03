import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { violacionesA11y } from '../test/axe'
import { HomePage } from './HomePage'

const SEAGULL = 'BYD Seagull EV300'
const YUAN = 'BYD Yuan Pro GS'
const ONIX = 'Chevrolet Onix LT 1.0'
const HB20 = 'Hyundai HB20 1.0 Comfort'
const KWID = 'Renault Kwid Evolution 1.0 SCe'
const USADO = 'Chevrolet Onix usado 2018-2021'

function tocar(nombre: string) {
  const catalogo = within(screen.getByRole('region', { name: /Catálogo/ }))
  fireEvent.click(catalogo.getByRole('button', { name: new RegExp(`^${nombre}`) }))
}

function cargarRecorrido(km: string, veces: string, indice = 0) {
  fireEvent.change(screen.getAllByLabelText('Distancia (km)')[indice]!, { target: { value: km } })
  fireEvent.change(screen.getAllByLabelText('Veces por semana')[indice]!, {
    target: { value: veces },
  })
}

function celdasDe(fila: RegExp) {
  return within(screen.getByRole('row', { name: fila })).getAllByRole('cell')
}

function armarVs(a: string, b: string, km = '20', veces = '5') {
  render(<HomePage />)
  tocar(a)
  tocar(b)
  cargarRecorrido(km, veces)
}

describe('portada: el comparador', () => {
  it('muestra el título, los siete autos y el pie con las versiones', async () => {
    const { container } = render(<HomePage />)
    expect(
      screen.getByRole('heading', { level: 1, name: '¿Qué auto te conviene?' }),
    ).toBeInTheDocument()
    const catalogo = within(screen.getByRole('region', { name: /Catálogo/ }))
    expect(catalogo.getAllByRole('button')).toHaveLength(7)
    expect(screen.getByText('Motor 0.1.0 · Datos 0.1.0')).toBeInTheDocument()
    expect(await violacionesA11y(container)).toEqual([])
  })

  it('CA-1 los datos del catálogo vienen de @ctu/data y llevan sus avisos', () => {
    render(<HomePage />)
    const catalogo = within(screen.getByRole('region', { name: /Catálogo/ }))
    const nammi = catalogo.getByRole('button', { name: /^Dongfeng Nammi 330/ })
    expect(nammi).toHaveTextContent('USD 18.990')
    expect(nammi).toHaveTextContent('330 km CLTC')
    expect(nammi).toHaveTextContent(/Chile/)
    expect(catalogo.getByRole('button', { name: /^Chevrolet Onix usado/ })).toHaveTextContent(
      'USD 11.495',
    )
  })

  it('arranca sin autos elegidos y con un recorrido vacío', () => {
    render(<HomePage />)
    expect(screen.getAllByText('Tocá un auto de la lista')).toHaveLength(2)
    expect(screen.queryByText(/Te conviene/)).toBeNull()
  })
})

describe('E-1 CA-3 CA-4 CA-7 eléctrico contra nafta', () => {
  it('muestra los km por mes, los dos totales y recomienda al Seagull', () => {
    armarVs(SEAGULL, ONIX)
    expect(screen.getByText(/866,67 km por mes/)).toBeInTheDocument()
    const totales = within(screen.getByRole('list', { name: 'Total por mes de cada auto' }))
    expect(totales.getByText(/\$ 7\.839/)).toBeInTheDocument()
    expect(totales.getByText(/\$ 14\.011/)).toBeInTheDocument()
    expect(screen.getByText(`Te conviene el ${SEAGULL}`)).toBeInTheDocument()
    expect(
      screen.getByText(/Te sale \$ 6\.172 menos por mes que el Chevrolet Onix LT 1\.0/),
    ).toBeInTheDocument()
    expect(screen.getByText(/Donde más gana es en/)).toBeInTheDocument()
  })

  it('CA-4 el desglose del Seagull son cinco filas que suman el total', () => {
    armarVs(SEAGULL, ONIX)
    const valor = (fila: RegExp) =>
      Number(/\$ ([\d.]+)/.exec(celdasDe(fila)[0]!.textContent)![1]!.replaceAll('.', ''))
    const suma =
      valor(/Energía o nafta/) +
      valor(/Mantenimiento/) +
      valor(/Patente/) +
      valor(/Seguro/) +
      valor(/Depreciación/)
    expect(valor(/Energía o nafta/)).toBe(840)
    expect(valor(/Depreciación/)).toBe(3823)
    expect(Math.abs(suma - valor(/Total por mes/))).toBeLessThanOrEqual(3)
  })

  it('el precio en USD de cada auto está en la tabla', () => {
    armarVs(SEAGULL, ONIX)
    expect(celdasDe(/^Precio/).map((c) => c.textContent)).toEqual(['USD 18.990', 'USD 18.990'])
  })

  it('CE-3 el recorrido nuevo arranca con ida y vuelta y en ciudad', () => {
    render(<HomePage />)
    tocar(SEAGULL)
    tocar(ONIX)
    expect(screen.getByRole('switch', { name: 'Ida y vuelta' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Ciudad' })).toBeChecked()
  })
})

describe('E-2 CA-5 lugar de carga', () => {
  it('se pide solo si hay un eléctrico en el vs', () => {
    armarVs(HB20, ONIX)
    expect(screen.queryByRole('group', { name: /Dónde cargás el eléctrico/ })).toBeNull()
  })

  it('con un eléctrico se pide, y arranca en casa con tarifa simple', () => {
    armarVs(SEAGULL, ONIX)
    expect(screen.getByRole('group', { name: /Dónde cargás el eléctrico/ })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'En casa, tarifa simple' })).toBeChecked()
  })

  it('doble horario baja la energía del Seagull a 474 $ y el Onix no cambia', () => {
    armarVs(SEAGULL, ONIX)
    const nafta = celdasDe(/Energía o nafta/)[1]!.textContent
    fireEvent.click(screen.getByRole('radio', { name: 'En casa, doble horario' }))
    expect(celdasDe(/Energía o nafta/)[0]).toHaveTextContent('$ 474')
    expect(celdasDe(/Energía o nafta/)[1]!.textContent).toBe(nafta)
  })

  it('cargador público sube la energía del Seagull a 996 $ y sigue con los mismos recorridos', () => {
    armarVs(SEAGULL, ONIX)
    fireEvent.click(screen.getByRole('radio', { name: 'Cargador público' }))
    expect(celdasDe(/Energía o nafta/)[0]).toHaveTextContent('$ 996')
    expect(screen.getByLabelText('Distancia (km)')).toHaveValue('20')
  })

  it('E-10 dos eléctricos: con carga pública el Yuan Pro paga 1.228 $ de energía', () => {
    armarVs(SEAGULL, YUAN)
    fireEvent.click(screen.getByRole('radio', { name: 'Cargador público' }))
    expect(celdasDe(/Energía o nafta/)[1]).toHaveTextContent('$ 1.228')
  })
})

describe('E-3 CA-6 ciudad y ruta', () => {
  it('con un segundo recorrido en ruta suma 1.733,33 km y la nafta del Onix es 10.151 $', () => {
    armarVs(SEAGULL, ONIX)
    fireEvent.click(screen.getByRole('button', { name: /Otro recorrido/ }))
    cargarRecorrido('100', '1', 1)
    fireEvent.click(screen.getAllByRole('radio', { name: 'Ruta' })[1]!)
    expect(screen.getByText(/1\.733,33 km por mes/)).toBeInTheDocument()
    expect(celdasDe(/Energía o nafta/)[1]).toHaveTextContent('$ 10.151')
  })

  it('un recorrido se puede borrar y los km se recalculan', () => {
    armarVs(SEAGULL, ONIX)
    fireEvent.click(screen.getByRole('button', { name: /Otro recorrido/ }))
    cargarRecorrido('100', '1', 1)
    fireEvent.click(screen.getByRole('button', { name: 'Borrar recorrido 2' }))
    expect(screen.getByText(/866,67 km por mes/)).toBeInTheDocument()
  })
})

describe('E-4 parejos', () => {
  it('Kwid contra Onix usado dice que están parejos y que el Kwid gana en nafta', () => {
    armarVs(KWID, USADO)
    expect(screen.getByText('Están parejos')).toBeInTheDocument()
    expect(screen.getByText(new RegExp(`${KWID} gana en nafta`))).toBeInTheDocument()
    expect(screen.getByText(/2,5 %/)).toBeInTheDocument()
  })
})

describe('E-5 CA-11 entradas inválidas', () => {
  it('distancia 0: dice qué corregir y no calcula', () => {
    armarVs(SEAGULL, ONIX, '0', '5')
    expect(screen.getByText('La distancia tiene que ser mayor que 0 km.')).toBeInTheDocument()
    expect(screen.getByText('Corregí los recorridos para ver el resultado')).toBeInTheDocument()
    expect(screen.queryByText(/Te conviene/)).toBeNull()
    expect(screen.queryByRole('table')).toBeNull()
  })

  it('15 veces por semana: marca el campo y no calcula', () => {
    armarVs(SEAGULL, ONIX, '20', '15')
    expect(screen.getByLabelText('Veces por semana')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getAllByRole('alert').length).toBeGreaterThan(0)
    expect(screen.queryByText(/Te conviene/)).toBeNull()
  })

  it('sin recorridos cargados pide cargar el primero', () => {
    render(<HomePage />)
    tocar(SEAGULL)
    tocar(ONIX)
    expect(screen.getByText('Cargá tu primer recorrido')).toBeInTheDocument()
    expect(screen.queryByText(/Te conviene/)).toBeNull()
  })

  it('al corregir el dato vuelve el resultado', () => {
    armarVs(SEAGULL, ONIX, '0', '5')
    cargarRecorrido('20', '5')
    expect(screen.queryByText('La distancia tiene que ser mayor que 0 km.')).toBeNull()
    expect(screen.getByText(`Te conviene el ${SEAGULL}`)).toBeInTheDocument()
  })
})

describe('E-11 CA-8 viabilidad', () => {
  it('160 km de ida y vuelta: el Seagull no llega y el Yuan Pro sí', () => {
    render(<HomePage />)
    tocar(SEAGULL)
    tocar(YUAN)
    cargarRecorrido('160', '1')
    fireEvent.click(screen.getByRole('radio', { name: 'Ruta' }))
    expect(screen.getByText(`El ${SEAGULL} no llega sin cargar en el camino`)).toBeInTheDocument()
    expect(screen.getByText(`El ${YUAN} llega`)).toBeInTheDocument()
    expect(screen.getByText(/recorrido más largo del día 320 km/)).toBeInTheDocument()
  })

  it('con 20 km de ida y vuelta los dos llegan', () => {
    armarVs(SEAGULL, YUAN)
    expect(screen.getByText(`El ${SEAGULL} llega`)).toBeInTheDocument()
    expect(screen.getByText(`El ${YUAN} llega`)).toBeInTheDocument()
  })
})

describe('E-12 CA-2 CA-9 catálogo y varios vs', () => {
  function lugares() {
    return screen
      .queryAllByRole('button', { name: /^Sacar .* del lugar \d$/ })
      .map((b) => b.getAttribute('aria-label'))
  }

  it('CA-2 el mismo auto no se puede elegir dos veces: tocarlo otra vez lo saca', () => {
    render(<HomePage />)
    tocar(SEAGULL)
    expect(lugares()).toEqual([`Sacar ${SEAGULL} del lugar 1`])
    tocar(SEAGULL)
    expect(lugares()).toEqual([])
    expect(screen.getAllByText('Tocá un auto de la lista')).toHaveLength(2)
  })

  it('el segundo auto va al lugar libre', () => {
    render(<HomePage />)
    tocar(SEAGULL)
    tocar(ONIX)
    expect(lugares()).toEqual([`Sacar ${SEAGULL} del lugar 1`, `Sacar ${ONIX} del lugar 2`])
  })

  it('cambiar el Onix por el HB20 mantiene los recorridos y deja el vs anterior en la lista', () => {
    armarVs(SEAGULL, ONIX)
    fireEvent.click(screen.getByRole('button', { name: `Sacar ${ONIX} del lugar 2` }))
    tocar(HB20)
    expect(lugares()).toEqual([`Sacar ${SEAGULL} del lugar 1`, `Sacar ${HB20} del lugar 2`])
    expect(screen.getByLabelText('Distancia (km)')).toHaveValue('20')
    expect(screen.getByLabelText('Veces por semana')).toHaveValue('5')
    expect(screen.getByText(/866,67 km por mes/)).toBeInTheDocument()
    const anteriores = within(screen.getByRole('navigation', { name: 'Tus vs anteriores' }))
    expect(anteriores.getByRole('button', { name: `${SEAGULL} vs ${ONIX}` })).toBeInTheDocument()
  })

  it('CA-9 se vuelve a abrir un vs anterior sin perder los recorridos', () => {
    armarVs(SEAGULL, ONIX)
    fireEvent.click(screen.getByRole('button', { name: `Sacar ${ONIX} del lugar 2` }))
    tocar(HB20)
    fireEvent.click(screen.getByRole('button', { name: `${SEAGULL} vs ${ONIX}` }))
    expect(lugares()).toEqual([`Sacar ${SEAGULL} del lugar 1`, `Sacar ${ONIX} del lugar 2`])
    expect(screen.getByLabelText('Distancia (km)')).toHaveValue('20')
    expect(screen.getByText(`Te conviene el ${SEAGULL}`)).toBeInTheDocument()
  })

  it('E-16 CE-6 con los dos lugares llenos, un tercer auto reemplaza al Auto 2 y los recorridos siguen', () => {
    armarVs(SEAGULL, ONIX)
    tocar(HB20)
    expect(lugares()).toEqual([`Sacar ${SEAGULL} del lugar 1`, `Sacar ${HB20} del lugar 2`])
    expect(screen.getByLabelText('Distancia (km)')).toHaveValue('20')
    expect(screen.getByText(/866,67 km por mes/)).toBeInTheDocument()
    const totales = within(screen.getByRole('list', { name: 'Total por mes de cada auto' }))
    expect(totales.getByText(/\$ 13\.505/)).toBeInTheDocument()
  })

  it('el lugar de carga elegido se mantiene al cambiar un auto', () => {
    armarVs(SEAGULL, ONIX)
    fireEvent.click(screen.getByRole('radio', { name: 'Cargador público' }))
    tocar(YUAN)
    expect(screen.getByRole('radio', { name: 'Cargador público' })).toBeChecked()
  })

  it('CE-2 elegir dos autos y cargar E-1 lleva a un resultado con 4 interacciones', () => {
    render(<HomePage />)
    tocar(SEAGULL)
    tocar(ONIX)
    fireEvent.change(screen.getByLabelText('Distancia (km)'), { target: { value: '20' } })
    fireEvent.change(screen.getByLabelText('Veces por semana'), { target: { value: '5' } })
    expect(screen.getByText(`Te conviene el ${SEAGULL}`)).toBeInTheDocument()
  })
})

describe('E-6 CA-10 avisos con los datos reales', () => {
  it('el total y la nafta del Onix LT llevan "por revalidar"; los valores secundarios del Seagull no', () => {
    armarVs(SEAGULL, ONIX)
    expect(celdasDe(/Energía o nafta/)[1]).toHaveTextContent('por revalidar')
    expect(celdasDe(/Total por mes/)[1]).toHaveTextContent('por revalidar')
    expect(celdasDe(/Energía o nafta/)[0]).not.toHaveTextContent(/por revalidar|aproximado/)
  })

  it('el Nammi avisa su mantenimiento aproximado', () => {
    armarVs('Dongfeng Nammi 330', ONIX)
    expect(celdasDe(/Mantenimiento/)[0]).toHaveTextContent('aproximado')
  })

  const detalleDe = () =>
    screen.getByText('Fuente, fecha y estado de cada valor').closest('details')!

  it('E-6 CA-10 las fuentes oficiales muestran su nombre y todas muestran la fecha', () => {
    armarVs(SEAGULL, ONIX)
    const detalle = detalleDe()
    expect(detalle.textContent).toMatch(/UTE/)
    expect(detalle.textContent).toMatch(/Presidencia/)
    expect(detalle.textContent).toMatch(/\d{4}-\d{2}-\d{2}/)
  })

  it('E-6 CA-10 el precio de Autoblog y los datos de Brasil no muestran el nombre de su fuente', () => {
    armarVs(SEAGULL, ONIX)
    const texto = detalleDe().textContent
    for (const nombre of ['Autoblog', 'INMETRO', 'PBEV', 'Trocando Marcha', 'datosuruguay']) {
      expect(texto, nombre).not.toContain(nombre)
    }
  })

  it('E-6 CA-10 los datos de Chile, Argentina y Mercado Libre tampoco muestran su fuente', () => {
    armarVs('Dongfeng Nammi 330', KWID)
    const texto = detalleDe().textContent
    for (const nombre of ['Callegari', 'Renault Argentina', 'Autoblog']) {
      expect(texto, nombre).not.toContain(nombre)
    }
    fireEvent.click(screen.getByRole('button', { name: `Sacar ${KWID} del lugar 2` }))
    tocar(USADO)
    expect(detalleDe().textContent).not.toContain('Mercado Libre')
  })

  it('E-6 CA-10 ninguna fuente lleva link', () => {
    armarVs(SEAGULL, ONIX)
    const detalle = detalleDe()
    expect(detalle.querySelectorAll('a')).toHaveLength(0)
    expect(detalle.textContent).not.toMatch(/https?:|www[.]/)
    expect(document.body.querySelectorAll('a[href]')).toHaveLength(0)
  })
})

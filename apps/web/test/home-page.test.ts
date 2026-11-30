import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@ctu/engine', () => ({ ENGINE_VERSION: '9.8.7' }))
vi.mock('@ctu/data', () => ({ DATA_VERSION: '6.5.4' }))

describe('HomePage', () => {
  it('E-7 el pie muestra las versiones leídas de los paquetes (reales: 0.1.0)', async () => {
    // Con versiones simuladas: el texto no puede estar escrito a mano en HomePage.
    const { HomePage } = await import('../src/HomePage')
    const html = renderToString(createElement(HomePage))
    expect(html).toContain('Motor 9.8.7 · Datos 6.5.4')

    // Con las versiones reales: lo que el pie muestra en producción (CA-3).
    const motor = await vi.importActual<{ ENGINE_VERSION: string }>('@ctu/engine')
    const datos = await vi.importActual<{ DATA_VERSION: string }>('@ctu/data')
    expect(`Motor ${motor.ENGINE_VERSION} · Datos ${datos.DATA_VERSION}`).toBe(
      'Motor 0.1.0 · Datos 0.1.0',
    )
  })
})

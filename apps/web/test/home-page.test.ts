import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@ctu/engine', () => ({ ENGINE_VERSION: '9.8.7' }))
vi.mock('@ctu/data', () => ({ DATA_VERSION: '6.5.4' }))

describe('HomePage', () => {
  it('E-7 el pie muestra las versiones leídas de los paquetes', async () => {
    const { HomePage } = await import('../src/HomePage')
    const html = renderToString(createElement(HomePage))
    expect(html).toContain('Motor 9.8.7 · Datos 6.5.4')
  })
})

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { violacionesA11y } from '../test/axe'
import { HomePage } from './HomePage'

describe('portada', () => {
  it('muestra el título con componentes de @ctu/ui y sin problemas de accesibilidad', async () => {
    const { container } = render(<HomePage />)
    expect(
      screen.getByRole('heading', { level: 1, name: 'Comparador de transporte' }),
    ).toBeInTheDocument()
    expect(container.querySelector('[data-slot="card"]')).not.toBeNull()
    expect(await violacionesA11y(container)).toEqual([])
  })
})

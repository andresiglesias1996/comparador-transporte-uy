import { describe, expect, it } from 'vitest'
import { ENGINE_VERSION } from '@ctu/engine'

describe('@ctu/engine', () => {
  it('E-2 el motor exporta su versión', () => {
    expect(ENGINE_VERSION).toBe('0.1.0')
  })
})

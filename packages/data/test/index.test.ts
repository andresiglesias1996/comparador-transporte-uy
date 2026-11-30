import { describe, expect, it } from 'vitest'
import { DATA_VERSION } from '@ctu/data'

describe('@ctu/data', () => {
  it('E-3 los datos exportan su versión', () => {
    expect(DATA_VERSION).toBe('0.1.0')
  })
})

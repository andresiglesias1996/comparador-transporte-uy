import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const raiz = resolve(import.meta.dirname, '..')
const paquete = JSON.parse(readFileSync(resolve(raiz, 'package.json'), 'utf8')) as {
  scripts: Record<string, string>
}

describe('scripts de la raíz (ADR 0010)', () => {
  it('E-1 los scripts de la raíz son los del contrato', () => {
    expect(paquete.scripts.lint).toBe('eslint .')
    expect(paquete.scripts['format:check']).toBe('prettier --check .')
    expect(paquete.scripts.format).toBe('prettier --write .')
    expect(paquete.scripts.typecheck).toMatch(/^tsc -b/)
    expect(paquete.scripts.test).toBe('vitest run')
  })
})

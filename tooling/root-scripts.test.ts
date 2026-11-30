import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const raiz = resolve(import.meta.dirname, '..')
const paquete = JSON.parse(readFileSync(resolve(raiz, 'package.json'), 'utf8')) as {
  scripts: Record<string, string>
  workspaces: string[]
}

describe('scripts de la raíz (ADR 0010)', () => {
  it('E-1 los scripts de la raíz son los del contrato', () => {
    expect(paquete.scripts.lint).toBe('eslint .')
    expect(paquete.scripts['format:check']).toBe('prettier --check .')
    expect(paquete.scripts.format).toBe('prettier --write .')
    expect(paquete.scripts.typecheck).toMatch(/^tsc -b/)
    expect(paquete.scripts.test).toBe('vitest run')
  })

  it('E-1 el typecheck cubre todos los proyectos y cada uno tiene su tsconfig', () => {
    const proyectos = ['packages/engine', 'packages/data', 'apps/web', 'e2e', 'tooling']
    const args = (paquete.scripts.typecheck ?? '').split(/\s+/)
    for (const p of proyectos) {
      expect(args, `typecheck incluye ${p}`).toContain(p)
      expect(existsSync(resolve(raiz, p, 'tsconfig.json')), `${p}/tsconfig.json existe`).toBe(true)
    }
  })

  it('E-1 el monorepo declara los workspaces y no tiene apps/api', () => {
    expect(paquete.workspaces).toEqual(['apps/*', 'packages/*'])
    expect(existsSync(resolve(raiz, 'apps/api'))).toBe(false)
  })
})

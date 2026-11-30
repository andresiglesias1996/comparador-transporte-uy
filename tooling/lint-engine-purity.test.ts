import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { ESLint } from 'eslint'

const raiz = resolve(import.meta.dirname, '..')

async function restringidos(archivo: string): Promise<{ nivel: unknown; nombres: string[] }> {
  const eslint = new ESLint({ cwd: raiz })
  const config = (await eslint.calculateConfigForFile(archivo)) as {
    rules?: Record<string, unknown[] | undefined>
  }
  const regla = config.rules?.['no-restricted-globals']
  const [nivel, ...opciones] = regla ?? []
  const nombres = opciones.map((o) => (typeof o === 'string' ? o : (o as { name: string }).name))
  return { nivel, nombres }
}

describe('regla de motor puro del ESLint (ADR 0010)', () => {
  it('E-4 en packages/engine, fetch está prohibido como error', async () => {
    const { nivel, nombres } = await restringidos('packages/engine/src/index.ts')
    expect(nivel).toBe(2)
    expect(nombres).toContain('fetch')
  })

  it('E-5 en apps/web, fetch no está prohibido', async () => {
    const { nombres } = await restringidos('apps/web/src/main.tsx')
    expect(nombres).not.toContain('fetch')
  })
})

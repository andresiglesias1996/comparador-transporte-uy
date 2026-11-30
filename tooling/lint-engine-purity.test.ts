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

/** Lintea un código de ejemplo "como si" estuviera en `archivo` y devuelve los usos prohibidos de globales. */
async function globalesProhibidos(archivo: string, codigo: string): Promise<string[]> {
  const eslint = new ESLint({ cwd: raiz })
  const [resultado] = await eslint.lintText(codigo, { filePath: resolve(raiz, archivo) })
  return (resultado?.messages ?? [])
    .filter((m) => m.ruleId === 'no-restricted-globals')
    .map((m) => `${String(m.severity)}:${m.message}`)
}

const usaFetch = "export const pedir = (): unknown => fetch('/x')\n"

describe('regla de motor puro del ESLint (ADR 0010)', () => {
  it('E-4 en packages/engine, fetch está prohibido como error', async () => {
    const { nivel, nombres } = await restringidos('packages/engine/src/index.ts')
    expect(nivel).toBe(2)
    expect(nombres).toEqual(expect.arrayContaining(['fetch', 'window', 'document']))
    const usos = await globalesProhibidos('packages/engine/src/index.ts', usaFetch)
    expect(usos).toHaveLength(1)
    expect(usos[0]).toMatch(/^2:/)
  })

  it('E-5 en apps/web, fetch no está prohibido', async () => {
    const { nombres } = await restringidos('apps/web/src/main.tsx')
    expect(nombres).not.toContain('fetch')
    expect(await globalesProhibidos('apps/web/src/main.tsx', usaFetch)).toEqual([])
  })
})

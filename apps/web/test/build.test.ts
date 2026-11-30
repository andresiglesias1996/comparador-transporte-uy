import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { build } from 'vite'

const raiz = resolve(import.meta.dirname, '..')
let salida = ''

describe('build de producción de la web', () => {
  beforeAll(async () => {
    salida = mkdtempSync(join(tmpdir(), 'ctu-web-build-'))
    await build({ root: raiz, logLevel: 'silent', build: { outDir: salida, emptyOutDir: true } })
  }, 120_000)

  afterAll(() => {
    if (salida) rmSync(salida, { recursive: true, force: true })
  })

  it('E-6 el build genera el index.html con título e idioma', () => {
    const html = readFileSync(join(salida, 'index.html'), 'utf8')
    expect(html).toContain('<title>Comparador de transporte</title>')
    expect(html).toContain('lang="es-UY"')
  })

  it('E-7 el bundle incluye los textos y las versiones de los paquetes', () => {
    const carpeta = join(salida, 'assets')
    const js = readdirSync(carpeta)
      .filter((f) => f.endsWith('.js'))
      .map((f) => readFileSync(join(carpeta, f), 'utf8'))
      .join('\n')
    expect(js.includes('Motor '), 'el bundle incluye "Motor "').toBe(true)
    expect(js.includes('Datos '), 'el bundle incluye "Datos "').toBe(true)
    expect(js.includes('0.1.0'), 'el bundle incluye la versión 0.1.0').toBe(true)
  })
})

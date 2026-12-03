import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { build } from 'vite'

const raiz = resolve(import.meta.dirname, '..')
let salida = ''

describe('build de producción de la web', () => {
  beforeAll(async () => {
    // Vitest corre con NODE_ENV=test y Vite lo respeta: sin esto el build sale en modo desarrollo y con la galería.
    vi.stubEnv('NODE_ENV', 'production')
    salida = mkdtempSync(join(tmpdir(), 'ctu-web-build-'))
    await build({ root: raiz, logLevel: 'silent', build: { outDir: salida, emptyOutDir: true } })
  }, 120_000)

  afterAll(() => {
    vi.unstubAllEnvs()
    if (salida) rmSync(salida, { recursive: true, force: true })
  })

  it('E-6 el build genera el index.html con título e idioma', () => {
    const html = readFileSync(join(salida, 'index.html'), 'utf8')
    expect(html).toContain('<title>Comparador de transporte</title>')
    expect(html).toContain('lang="es-UY"')
  })

  it('E-9 CA-13 el build de producción no incluye el código de la galería', () => {
    const archivos = readdirSync(salida, { recursive: true, encoding: 'utf8' }).filter((f) =>
      /[.](js|css|html)$/.test(f),
    )
    expect(archivos.length).toBeGreaterThan(0)
    for (const archivo of archivos) {
      const texto = readFileSync(join(salida, archivo), 'utf8')
      expect(texto, archivo).not.toContain('Galería de prototipos')
    }
  })
})

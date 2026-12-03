import { Badge } from '@ctu/ui/components/badge'
import type { EntradaGaleria, ModuloEstados } from './tipos'

// Incluye las alternativas en `_alternatives/`: la galería existe para compararlas.
const modulos = import.meta.glob<ModuloEstados>('../screens/**/*.states.ts', { eager: true })

interface Pantalla {
  ruta: string
  entrada: EntradaGaleria<object>
}

const ANCHOS = [375, 1280] as const
const ALTO_MARCO = 720
const ANCHO_VISIBLE_1280 = 640

function pantallas(): Pantalla[] {
  return Object.entries(modulos)
    .flatMap(([ruta, modulo]) => (modulo.galeria ? [{ ruta, entrada: modulo.galeria }] : []))
    .sort((a, b) => a.ruta.localeCompare(b.ruta))
}

function urlEstado(ruta: string, estado: string): string {
  const params = new URLSearchParams({ ruta, estado })
  return `/galeria?${params.toString()}`
}

/** Un estado solo, sin marco: lo que se carga dentro de cada iframe. */
function EstadoSolo({ ruta, estado }: { ruta: string; estado: string }): React.JSX.Element {
  const pantalla = pantallas().find((p) => p.ruta === ruta)
  const props = pantalla?.entrada.estados[estado]
  if (!pantalla || !props)
    return (
      <p className="p-4">
        No existe el estado «{estado}» en {ruta}.
      </p>
    )
  const Componente = pantalla.entrada.componente
  return <Componente {...props} />
}

function Marco({ ruta, estado, ancho }: { ruta: string; estado: string; ancho: number }) {
  // A 1280 px el marco se achica a la mitad para que entren los dos lado a lado.
  const escala = ancho > ANCHO_VISIBLE_1280 ? ANCHO_VISIBLE_1280 / ancho : 1
  return (
    <figure className="flex flex-col gap-1">
      <figcaption className="text-muted-foreground text-xs">{ancho} px</figcaption>
      <div
        className="overflow-hidden rounded-md border"
        style={{ width: ancho * escala, height: ALTO_MARCO * escala }}
      >
        <iframe
          title={`${estado} a ${String(ancho)} px`}
          src={urlEstado(ruta, estado)}
          style={{
            width: ancho,
            height: ALTO_MARCO,
            transform: `scale(${String(escala)})`,
            transformOrigin: 'top left',
          }}
        />
      </div>
    </figure>
  )
}

export function Galeria(): React.JSX.Element {
  const params = new URLSearchParams(window.location.search)
  const ruta = params.get('ruta')
  const estado = params.get('estado')
  if (ruta && estado) return <EstadoSolo ruta={ruta} estado={estado} />

  const lista = pantallas()
  return (
    <main className="mx-auto flex max-w-[1400px] flex-col gap-10 p-6">
      <header>
        <h1 className="text-2xl font-semibold">Galería de prototipos</h1>
        <p className="text-muted-foreground">
          Cada estado de cada pantalla a 375 px y a 1280 px. Solo existe en desarrollo.
        </p>
      </header>
      {lista.length === 0 && (
        <p>Todavía no hay pantallas: cada una suma un archivo `*.states.ts` en `src/screens/`.</p>
      )}
      {lista.map(({ ruta: r, entrada }) => (
        <section key={r} className="flex flex-col gap-6">
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            {entrada.titulo}
            {r.includes('/_alternatives/') && <Badge variant="secondary">alternativa</Badge>}
          </h2>
          <p className="text-muted-foreground text-xs">{r}</p>
          {Object.keys(entrada.estados).map((e) => (
            <div key={e} className="flex flex-col gap-2">
              <h3 className="font-medium">{e}</h3>
              <div className="flex flex-wrap gap-4">
                {ANCHOS.map((ancho) => (
                  <Marco key={ancho} ruta={r} estado={e} ancho={ancho} />
                ))}
              </div>
            </div>
          ))}
        </section>
      ))}
    </main>
  )
}

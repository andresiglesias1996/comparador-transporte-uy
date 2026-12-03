import { Badge } from '@ctu/ui/components/badge'
import { Button } from '@ctu/ui/components/button'
import { Label } from '@ctu/ui/components/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ctu/ui/components/select'
import { useEffect, useState } from 'react'
import type { EntradaGaleria, ModuloEstados } from './tipos'

// Incluye las alternativas en `_alternatives/`: la galería existe para compararlas.
const modulos = import.meta.glob<ModuloEstados>('../screens/**/*.states.ts', { eager: true })

interface Variante {
  ruta: string
  pantalla: string
  esAlternativa: boolean
  entrada: EntradaGaleria<object>
}

const DISPOSITIVOS = {
  '375': { ancho: 375, alto: 720, nombre: 'Celular · 375 px' },
  '1280': { ancho: 1280, alto: 800, nombre: 'Compu · 1280 px' },
} as const
type Dispositivo = keyof typeof DISPOSITIVOS
type Alto = 'pantalla' | 'completo'

function variantes(): Variante[] {
  return Object.entries(modulos)
    .flatMap(([ruta, modulo]) => {
      if (!modulo.galeria) return []
      const tramos = ruta.replace('../screens/', '').split('/')
      const esAlternativa = tramos[0] === '_alternatives'
      const pantalla = (esAlternativa ? tramos[1] : tramos[0]) ?? ruta
      return [{ ruta, pantalla, esAlternativa, entrada: modulo.galeria }]
    })
    .sort((a, b) => a.ruta.localeCompare(b.ruta))
}

/** Claves de estado de todas las variantes, en el orden en que aparecen. */
function estadosDe(lista: readonly Variante[]): string[] {
  return [...new Set(lista.flatMap((v) => Object.keys(v.entrada.estados)))]
}

function urlSolo(ruta: string, estado: string): string {
  return `/galeria?${new URLSearchParams({ ruta, estado }).toString()}`
}

/** Un estado solo, sin marco: lo que se carga dentro de cada iframe. */
function EstadoSolo({ ruta, estado }: { ruta: string; estado: string }): React.JSX.Element {
  const variante = variantes().find((v) => v.ruta === ruta)
  const props = variante?.entrada.estados[estado]
  if (!variante || !props) {
    return (
      <p className="p-4">
        No existe el estado «{estado}» en {ruta}.
      </p>
    )
  }
  const Componente = variante.entrada.componente
  return <Componente {...props} />
}

function Marco(props: {
  variante: Variante
  estado: string
  dispositivo: Dispositivo
  alto: Alto
  anchoColumna: number
}): React.JSX.Element {
  const { variante, estado, dispositivo, alto, anchoColumna } = props
  const { ancho, alto: altoPantalla } = DISPOSITIVOS[dispositivo]
  const [altoContenido, setAltoContenido] = useState<number>(altoPantalla)
  const escala = Math.min(1, anchoColumna / ancho)
  const altoMarco = alto === 'pantalla' ? altoPantalla : altoContenido
  const tieneEstado = estado in variante.entrada.estados

  function medir(iframe: HTMLIFrameElement): void {
    const doc = iframe.contentDocument
    if (!doc) return
    const actualizar = (): void => {
      setAltoContenido(Math.max(altoPantalla, doc.documentElement.scrollHeight))
    }
    actualizar()
    new ResizeObserver(actualizar).observe(doc.body)
  }

  return (
    <section className="flex min-w-0 flex-col gap-2">
      <header className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-semibold">
          {variante.entrada.titulo}
          {variante.esAlternativa && <Badge variant="secondary">alternativa</Badge>}
        </h2>
        {tieneEstado && (
          <a
            className="text-muted-foreground text-xs underline"
            href={urlSolo(variante.ruta, estado)}
            target="_blank"
            rel="noreferrer"
          >
            Abrir sola
          </a>
        )}
      </header>
      {tieneEstado ? (
        <div
          className="bg-background overflow-hidden rounded-md border shadow-sm"
          style={{ width: ancho * escala, height: altoMarco * escala }}
        >
          <iframe
            key={`${variante.ruta}-${estado}-${dispositivo}`}
            title={`${variante.entrada.titulo}: ${estado} a ${String(ancho)} px`}
            src={urlSolo(variante.ruta, estado)}
            onLoad={(e) => {
              medir(e.currentTarget)
            }}
            style={{
              width: ancho,
              height: altoMarco,
              transform: `scale(${String(escala)})`,
              transformOrigin: 'top left',
            }}
          />
        </div>
      ) : (
        <p className="text-muted-foreground rounded-md border border-dashed p-4 text-sm">
          Esta alternativa no tiene el estado «{estado}».
        </p>
      )}
    </section>
  )
}

function useParametro<T extends string>(nombre: string, porDefecto: T): [T, (v: T) => void] {
  const [valor, setValor] = useState<T>(
    () => (new URLSearchParams(window.location.search).get(nombre) as T | null) ?? porDefecto,
  )
  function cambiar(v: T): void {
    const params = new URLSearchParams(window.location.search)
    params.set(nombre, v)
    window.history.replaceState(null, '', `/galeria?${params.toString()}`)
    setValor(v)
  }
  return [valor, cambiar]
}

function useAnchoVentana(): number {
  const [ancho, setAncho] = useState(window.innerWidth)
  useEffect(() => {
    const alCambiar = (): void => {
      setAncho(window.innerWidth)
    }
    window.addEventListener('resize', alCambiar)
    return () => {
      window.removeEventListener('resize', alCambiar)
    }
  }, [])
  return ancho
}

function Comparacion(): React.JSX.Element {
  const todas = variantes()
  const pantallas = [...new Set(todas.map((v) => v.pantalla))]
  const [pantalla, setPantalla] = useParametro('pantalla', pantallas[0] ?? '')
  const deLaPantalla = todas.filter((v) => v.pantalla === pantalla)
  const estados = estadosDe(deLaPantalla)
  const [estadoElegido, setEstado] = useParametro('estado', estados[0] ?? '')
  const estado = estados.includes(estadoElegido) ? estadoElegido : (estados[0] ?? '')
  const [dispositivo, setDispositivo] = useParametro<Dispositivo>('ancho', '375')
  const [alto, setAlto] = useParametro<Alto>('alto', 'pantalla')
  const anchoVentana = useAnchoVentana()

  // A 375 px las alternativas van en columnas; a 1280 px, una debajo de la otra para que se lean.
  const enColumnas = dispositivo === '375'
  const relleno = 48
  const separacion = 24
  const anchoColumna = enColumnas
    ? (anchoVentana - relleno - separacion * (deLaPantalla.length - 1)) / deLaPantalla.length
    : anchoVentana - relleno

  if (todas.length === 0) {
    return (
      <main className="p-6">
        <h1 className="text-2xl font-semibold">Galería de prototipos</h1>
        <p>Todavía no hay pantallas: cada una suma un archivo `*.states.ts` en `src/screens/`.</p>
      </main>
    )
  }

  return (
    <main className="flex flex-col">
      <div className="bg-background/95 sticky top-0 z-10 flex flex-col gap-3 border-b px-6 py-3 backdrop-blur">
        <div className="flex flex-wrap items-end gap-4">
          <h1 className="mr-auto text-lg font-semibold">Galería de prototipos</h1>
          {pantallas.length > 1 && (
            <div className="flex flex-col gap-1">
              <Label htmlFor="galeria-pantalla">Pantalla</Label>
              <Select value={pantalla} onValueChange={setPantalla}>
                <SelectTrigger id="galeria-pantalla" className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {pantallas.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium">Tamaño</span>
            <div className="flex gap-1" role="group" aria-label="Tamaño">
              {(Object.keys(DISPOSITIVOS) as Dispositivo[]).map((d) => (
                <Button
                  key={d}
                  size="sm"
                  variant={d === dispositivo ? 'default' : 'outline'}
                  aria-pressed={d === dispositivo}
                  onClick={() => {
                    setDispositivo(d)
                  }}
                >
                  {DISPOSITIVOS[d].nombre}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium">Alto</span>
            <div className="flex gap-1" role="group" aria-label="Alto">
              <Button
                size="sm"
                variant={alto === 'pantalla' ? 'default' : 'outline'}
                aria-pressed={alto === 'pantalla'}
                onClick={() => {
                  setAlto('pantalla')
                }}
              >
                Lo que entra en pantalla
              </Button>
              <Button
                size="sm"
                variant={alto === 'completo' ? 'default' : 'outline'}
                aria-pressed={alto === 'completo'}
                onClick={() => {
                  setAlto('completo')
                }}
              >
                Página completa
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-1" role="group" aria-label="Estado">
          {estados.map((e) => (
            <Button
              key={e}
              size="sm"
              variant={e === estado ? 'secondary' : 'ghost'}
              aria-pressed={e === estado}
              onClick={() => {
                setEstado(e)
              }}
            >
              {e}
            </Button>
          ))}
        </div>
      </div>
      <div className={enColumnas ? 'flex gap-6 p-6' : 'flex flex-col gap-10 p-6'}>
        {deLaPantalla.map((v) => (
          <Marco
            key={v.ruta}
            variante={v}
            estado={estado}
            dispositivo={dispositivo}
            alto={alto}
            anchoColumna={anchoColumna}
          />
        ))}
      </div>
    </main>
  )
}

export function Galeria(): React.JSX.Element {
  const params = new URLSearchParams(window.location.search)
  const ruta = params.get('ruta')
  const estado = params.get('estado')
  if (ruta && estado) return <EstadoSolo ruta={ruta} estado={estado} />
  return <Comparacion />
}

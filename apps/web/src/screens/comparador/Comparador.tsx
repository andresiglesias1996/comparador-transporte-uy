import { Alert, AlertDescription, AlertTitle } from '@ctu/ui/components/alert'
import { Badge } from '@ctu/ui/components/badge'
import { Button } from '@ctu/ui/components/button'
import { Card } from '@ctu/ui/components/card'
import { Input } from '@ctu/ui/components/input'
import { Label } from '@ctu/ui/components/label'
import { Switch } from '@ctu/ui/components/switch'
import { ToggleGroup, ToggleGroupItem } from '@ctu/ui/components/toggle-group'
import { Plus, X, Zap, Fuel, Check } from 'lucide-react'
import type { JSX } from 'react'
import type {
  AutoCatalogo,
  Componente,
  ComparadorProps,
  CostoVista,
  Estado,
  IdAuto,
  LugarCarga,
  ResultadoVs,
} from './tipos'

const fmt = new Intl.NumberFormat('es-UY', { maximumFractionDigits: 0 })
const fmt1 = new Intl.NumberFormat('es-UY', { maximumFractionDigits: 1 })
const fmt2 = new Intl.NumberFormat('es-UY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const pesos = (n: number) => `$ ${fmt.format(n)}`
const usd = (n: number) => `USD ${fmt.format(n)}`

const COMPONENTES: { id: Componente; etiqueta: string }[] = [
  { id: 'energia', etiqueta: 'Energía o nafta' },
  { id: 'mantenimiento', etiqueta: 'Mantenimiento' },
  { id: 'patente', etiqueta: 'Patente' },
  { id: 'seguro', etiqueta: 'Seguro' },
  { id: 'depreciacion', etiqueta: 'Depreciación' },
]

const CARGAS: { id: LugarCarga; etiqueta: string }[] = [
  { id: 'casa-simple', etiqueta: 'En casa, tarifa simple' },
  { id: 'casa-doble', etiqueta: 'En casa, doble horario' },
  { id: 'publica', etiqueta: 'Cargador público' },
]

const AVISO: Partial<Record<Estado, string>> = {
  aproximado: 'aproximado',
  'por-revalidar': 'por revalidar',
  pendiente: 'falta el dato',
}

function Aviso({ estado }: { estado: Estado }) {
  const t = AVISO[estado]
  if (!t) return null
  return (
    <Badge
      variant="outline"
      className="ml-1 border-warning-border bg-warning px-1 py-0 text-xs text-warning-foreground"
    >
      {t}
    </Badge>
  )
}

const ORDEN_ESTADOS: readonly Estado[] = [
  'verificado',
  'secundario',
  'aproximado',
  'por-revalidar',
  'pendiente',
]

// El estado de un total es el peor de los estados de sus componentes.
const peor = (estados: readonly Estado[]): Estado =>
  estados.reduce((a, b) => (ORDEN_ESTADOS.indexOf(b) > ORDEN_ESTADOS.indexOf(a) ? b : a))

function resultadoDe(p: ComparadorProps): ResultadoVs {
  if (!p.resultado) throw new Error('Sin resultado')
  return p.resultado
}

function TipoIcono({ tipo }: { tipo: 'electrico' | 'nafta' }) {
  return tipo === 'electrico' ? (
    <Zap aria-hidden className="size-3.5 text-muted-foreground" />
  ) : (
    <Fuel aria-hidden className="size-3.5 text-muted-foreground" />
  )
}

function Lugar({
  n,
  auto,
  onSacar,
}: {
  n: 1 | 2
  auto: AutoCatalogo | undefined
  onSacar: () => void
}) {
  if (!auto) {
    return (
      <div className="flex min-h-14 min-w-0 flex-1 flex-col justify-center rounded-lg border-2 border-dashed border-muted-foreground/40 px-3 py-1.5">
        <span className="text-xs font-semibold">Auto {n}</span>
        <span className="text-xs text-muted-foreground">Tocá un auto de la lista</span>
      </div>
    )
  }
  return (
    <div className="flex min-h-14 min-w-0 flex-1 items-center gap-2 rounded-lg border-2 border-primary bg-card px-3 py-1.5">
      <div className="min-w-0 flex-1">
        <span className="block text-xs font-semibold text-muted-foreground">Auto {n}</span>
        <span className="block truncate text-sm font-semibold">{auto.nombre}</span>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-8 shrink-0"
        onClick={onSacar}
        aria-label={`Sacar ${auto.nombre} del lugar ${String(n)}`}
      >
        <X aria-hidden />
      </Button>
    </div>
  )
}

function FilaAuto({
  auto,
  lugar,
  onTocar,
}: {
  auto: AutoCatalogo
  lugar: 0 | 1 | null
  onTocar: () => void
}) {
  const bloqueado = !!auto.faltan?.length
  const deshabilitado = bloqueado
  return (
    <li>
      <button
        type="button"
        onClick={onTocar}
        disabled={deshabilitado}
        aria-pressed={lugar !== null}
        className="flex w-full items-start gap-2 rounded-md border bg-card px-2.5 py-2 text-left text-sm hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 aria-pressed:border-primary aria-pressed:bg-accent"
      >
        <span
          aria-hidden
          className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${lugar !== null ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
        >
          {lugar !== null ? lugar + 1 : <Plus className="size-3" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="font-semibold">{auto.nombre}</span>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <TipoIcono tipo={auto.tipo} />
              {auto.tipo === 'electrico' ? 'Eléctrico' : 'Nafta'} ·{' '}
              {auto.condicion === '0km' ? '0 km' : 'Usado'}
            </span>
          </span>
          <span className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
            <span>{usd(auto.precioUsd)}</span>
            <span>{auto.consumo}</span>
            {auto.autonomia && <span>{auto.autonomia}</span>}
          </span>
          {auto.avisos.length > 0 && (
            <span className="mt-1 flex flex-wrap gap-1">
              {auto.avisos.map((a) => (
                <Badge
                  key={a}
                  variant="outline"
                  className="border-warning-border bg-warning px-1 py-0 text-xs text-warning-foreground"
                >
                  {a}
                </Badge>
              ))}
            </span>
          )}
          {auto.faltan && (
            <span className="mt-1 block text-xs text-destructive">
              Falta: {auto.faltan.join(', ')}
            </span>
          )}
        </span>
      </button>
    </li>
  )
}

function Recorridos({ p }: { p: ComparadorProps }) {
  return (
    <section aria-labelledby="t-recorridos" className="space-y-2">
      <h2 id="t-recorridos" className="text-sm font-semibold">
        Tus recorridos
      </h2>
      <ul className="space-y-2">
        {p.recorridos.map((r, i) => {
          const eKm = p.errores.find((e) => e.recorridoId === r.id && e.campo === 'km')
          const eVeces = p.errores.find(
            (e) => e.recorridoId === r.id && e.campo === 'vecesPorSemana',
          )
          return (
            <li key={r.id} className="rounded-md border bg-card p-2">
              <div className="grid grid-cols-[1fr_1fr] items-end gap-2 sm:grid-cols-[6rem_6rem_auto_8rem_auto]">
                <div className="space-y-1">
                  <Label htmlFor={`km-${r.id}`} className="text-xs">
                    Distancia (km)
                  </Label>
                  <Input
                    id={`km-${r.id}`}
                    inputMode="decimal"
                    value={r.km}
                    aria-invalid={!!eKm}
                    aria-describedby={eKm ? `ekm-${r.id}` : undefined}
                    onChange={(e) => {
                      p.onCambiarRecorrido(r.id, { km: e.target.value })
                    }}
                    className="h-8"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`veces-${r.id}`} className="text-xs">
                    Veces por semana
                  </Label>
                  <Input
                    id={`veces-${r.id}`}
                    inputMode="numeric"
                    value={r.vecesPorSemana}
                    aria-invalid={!!eVeces}
                    aria-describedby={eVeces ? `eveces-${r.id}` : undefined}
                    onChange={(e) => {
                      p.onCambiarRecorrido(r.id, { vecesPorSemana: e.target.value })
                    }}
                    className="h-8"
                  />
                </div>
                <div className="flex items-center gap-2 pb-1">
                  <Switch
                    id={`iv-${r.id}`}
                    checked={r.idaYVuelta}
                    onCheckedChange={(v) => {
                      p.onCambiarRecorrido(r.id, { idaYVuelta: v })
                    }}
                  />
                  <Label htmlFor={`iv-${r.id}`} className="text-xs">
                    Ida y vuelta
                  </Label>
                </div>
                <fieldset className="pb-0.5">
                  <legend className="sr-only">Tipo de recorrido {i + 1}</legend>
                  <ToggleGroup
                    type="single"
                    variant="outline"
                    size="sm"
                    value={r.tipo}
                    onValueChange={(t) => {
                      // Tocar la opción activa la desmarcaría: el tipo siempre tiene un valor.
                      if (t === 'ciudad' || t === 'ruta') p.onCambiarRecorrido(r.id, { tipo: t })
                    }}
                    className="w-full text-xs"
                  >
                    <ToggleGroupItem
                      value="ciudad"
                      className="text-xs data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                    >
                      Ciudad
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="ruta"
                      className="text-xs data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                    >
                      Ruta
                    </ToggleGroupItem>
                  </ToggleGroup>
                </fieldset>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8 justify-self-end"
                  onClick={() => {
                    p.onQuitarRecorrido(r.id)
                  }}
                  aria-label={`Borrar recorrido ${String(i + 1)}`}
                  disabled={p.recorridos.length === 1 && !r.km && !r.vecesPorSemana}
                >
                  <X aria-hidden />
                </Button>
              </div>
              {(eKm ?? eVeces) && (
                <div className="mt-1 space-y-0.5 text-xs text-destructive">
                  {eKm && (
                    <p id={`ekm-${r.id}`} role="alert">
                      {eKm.mensaje}
                    </p>
                  )}
                  {eVeces && (
                    <p id={`eveces-${r.id}`} role="alert">
                      {eVeces.mensaje}
                    </p>
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ul>
      <Button type="button" variant="outline" size="sm" onClick={p.onAgregarRecorrido}>
        <Plus aria-hidden /> Otro recorrido
      </Button>
    </section>
  )
}

function Carga({ valor, onCambiar }: { valor: LugarCarga; onCambiar: (l: LugarCarga) => void }) {
  return (
    <fieldset className="space-y-1">
      <legend className="text-sm font-semibold">Dónde cargás el eléctrico</legend>
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        value={valor}
        onValueChange={(l) => {
          // Tocar la opción activa la desmarcaría: el lugar de carga siempre tiene un valor.
          const elegido = CARGAS.find((c) => c.id === l)
          if (elegido) onCambiar(elegido.id)
        }}
        className="w-full flex-wrap"
      >
        {CARGAS.map((c) => (
          <ToggleGroupItem
            key={c.id}
            value={c.id}
            className="text-xs data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
          >
            {c.etiqueta}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </fieldset>
  )
}

function Recomendacion({ p }: { p: ComparadorProps }) {
  const r = resultadoDe(p)
  const rec = r.recomendacion
  const g = r.autos[0].id === rec.ganador ? r.autos[0] : r.autos[1]
  const o = r.autos[0].id === rec.otro ? r.autos[0] : r.autos[1]
  const etiqueta = (c: Componente, a: CostoVista) =>
    c === 'energia'
      ? a.tipo === 'nafta'
        ? 'nafta'
        : 'energía'
      : c === 'depreciacion'
        ? 'depreciación'
        : c
  const pct = `${fmt1.format(rec.diferenciaPorcentaje * 100)} %`
  return (
    <Alert className="border-primary">
      <Check aria-hidden />
      <AlertTitle className="text-base">
        {rec.parejos ? 'Están parejos' : `Te conviene el ${g.nombre}`}
      </AlertTitle>
      <AlertDescription className="text-foreground">
        {rec.parejos ? (
          <>
            Entre el {g.nombre} y el {o.nombre} hay {pesos(rec.diferenciaMes)} por mes ({pct}). El{' '}
            {g.nombre} gana en {etiqueta(rec.componenteQueMasPesa, g)}, pero la diferencia es chica.
          </>
        ) : (
          <>
            Te sale {pesos(rec.diferenciaMes)} menos por mes que el {o.nombre} ({pct}). Donde más
            gana es en {etiqueta(rec.componenteQueMasPesa, g)}.
          </>
        )}
      </AlertDescription>
    </Alert>
  )
}

function Totales({ p, compacto }: { p: ComparadorProps; compacto?: boolean }) {
  const r = resultadoDe(p)
  const menor = r.autos[0].total <= r.autos[1].total ? r.autos[0].id : r.autos[1].id
  return (
    <ul
      className={`grid grid-cols-2 gap-2 ${compacto ? '' : 'mt-0'}`}
      aria-label="Total por mes de cada auto"
    >
      {r.autos.map((x) => (
        <li
          key={x.id}
          className={`min-w-0 rounded-md border px-2 py-1 ${x.id === menor ? 'border-success bg-success-muted' : 'bg-card'}`}
        >
          <span className="block truncate text-xs text-muted-foreground">{x.nombre}</span>
          <span className={`block font-bold tabular-nums ${compacto ? 'text-sm' : 'text-lg'}`}>
            {pesos(x.total)} <span className="text-xs font-normal">por mes</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

function Vs({ p }: { p: ComparadorProps }) {
  const r = resultadoDe(p)
  const [a, b] = r.autos
  const menorTotal = a.total <= b.total ? a.id : b.id
  const celda = (x: CostoVista, y: CostoVista, c: Componente) => {
    const menor = x.componentes[c] < y.componentes[c]
    return (
      <td className={`px-1 py-1 text-right align-top tabular-nums ${menor ? 'font-semibold' : ''}`}>
        {pesos(x.componentes[c])}
        {menor && <span className="sr-only"> (menor)</span>}
        <Aviso estado={x.estados[c]} />
      </td>
    )
  }
  return (
    <section aria-labelledby="t-vs" className="space-y-3">
      <h2 id="t-vs" className="sr-only">
        Resultado del vs
      </h2>
      <p className="text-sm" aria-live="polite">
        <span className="font-semibold">{fmt2.format(r.kmMes.total)} km por mes</span>
        <span className="text-muted-foreground">
          {' '}
          · ciudad {fmt1.format(r.kmMes.ciudad)} · ruta {fmt1.format(r.kmMes.ruta)} · recorrido más
          largo del día {fmt1.format(r.kmDiaMax)} km
        </span>
      </p>
      {r.autos.map(
        (x) =>
          x.viabilidad && (
            <Alert key={x.id} variant={x.viabilidad.llega ? 'default' : 'destructive'}>
              <Zap aria-hidden />
              <AlertTitle>
                {x.viabilidad.llega
                  ? `El ${x.nombre} llega`
                  : `El ${x.nombre} no llega sin cargar en el camino`}
              </AlertTitle>
              <AlertDescription>
                Tu recorrido más largo del día es de {fmt1.format(r.kmDiaMax)} km y su autonomía
                declarada es de {x.viabilidad.autonomiaKm} km ({x.viabilidad.ciclo}). La autonomía
                real suele ser menor.
              </AlertDescription>
            </Alert>
          ),
      )}
      <Card className="gap-0 overflow-x-auto py-2">
        <table className="w-full text-xs sm:text-sm">
          <caption className="sr-only">
            Costo mensual de cada auto, por componente, en pesos
          </caption>
          <thead>
            <tr className="border-b">
              <th scope="col" className="px-2 py-1 text-left font-medium text-muted-foreground">
                Por mes
              </th>
              {[a, b].map((x) => (
                <th
                  key={x.id}
                  scope="col"
                  className="px-1 py-1 text-right align-bottom font-semibold"
                >
                  {x.nombre}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPONENTES.map((c) => (
              <tr key={c.id} className="border-b last:border-0">
                <th scope="row" className="px-2 py-1 text-left font-normal">
                  {c.id === 'energia' ? 'Energía o nafta' : c.etiqueta}
                </th>
                {celda(a, b, c.id)}
                {celda(b, a, c.id)}
              </tr>
            ))}
            <tr className="border-t-2 bg-muted/50">
              <th scope="row" className="px-2 py-1.5 text-left font-semibold">
                Total por mes
              </th>
              {[a, b].map((x) => (
                <td
                  key={x.id}
                  className={`px-1 py-1.5 text-right text-sm font-bold tabular-nums sm:text-base ${x.id === menorTotal ? 'text-success-foreground' : ''}`}
                >
                  {pesos(x.total)}
                  <Aviso estado={peor(Object.values(x.estados))} />
                  {x.id === menorTotal && (
                    <span className="block text-xs font-medium">
                      {r.recomendacion.parejos ? 'apenas menor' : 'el más barato'}
                    </span>
                  )}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="px-2 py-1 text-left font-normal">
                Precio
              </th>
              {[a, b].map((x) => (
                <td key={x.id} className="px-1 py-1 text-right tabular-nums">
                  {usd(x.precioUsd)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </Card>
      <p className="text-xs text-muted-foreground">
        Cuenta a {p.anioTenencia} años con el auto: el total suma el uso y la compra repartida en
        los meses (depreciación). Dólar a 40,188 $ (interbancario al 30/10/2026).
      </p>
      <details className="rounded-md border bg-card p-2 text-xs">
        <summary className="cursor-pointer font-semibold focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none">
          Fuente, fecha y estado de cada valor
        </summary>
        <div className="mt-2 grid gap-3 md:grid-cols-2">
          {[a, b].map((x) => (
            <div key={x.id}>
              <p className="font-semibold">{x.nombre}</p>
              <ul className="mt-1 space-y-1">
                {x.fuentes.map((f) => (
                  <li key={f.etiqueta}>
                    <span className="font-medium">{f.etiqueta}:</span> {f.valor}.{' '}
                    {f.fuente ? `${f.fuente}, ` : ''}
                    {f.fecha}.
                    <Badge
                      variant={f.estado === 'verificado' ? 'secondary' : 'outline'}
                      className="ml-1 text-xs"
                    >
                      {f.estado}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </section>
  )
}

export function Comparador(p: ComparadorProps): JSX.Element {
  const porId = (id: IdAuto | null) => p.catalogo.find((a) => a.id === id)
  const llenos = p.lugares[0] !== null && p.lugares[1] !== null
  const hayElectrico = p.lugares.some((id) => porId(id)?.tipo === 'electrico')
  const sinDatos = p.recorridos.every((r) => !r.km.trim() && !r.vecesPorSemana.trim())
  return (
    <main className="mx-auto max-w-4xl space-y-3 bg-background px-4 pb-8 text-foreground">
      <header className="pt-4">
        <h1 className="text-xl font-bold">¿Qué auto te conviene?</h1>
        <p className="text-sm text-muted-foreground">
          Poné dos autos en la arena y mirá cuánto te cuesta cada uno por mes.
        </p>
      </header>

      {p.anteriores.length > 0 && (
        <nav
          aria-label="Tus vs anteriores"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          <span className="shrink-0 text-xs font-semibold text-muted-foreground">Anteriores</span>
          {p.anteriores.map((v) => (
            <Button
              key={v.id}
              type="button"
              variant="outline"
              size="sm"
              className="h-auto shrink-0 py-1 text-xs"
              onClick={() => {
                p.onAbrirAnterior(v.id)
              }}
            >
              {v.a} vs {v.b}
            </Button>
          ))}
        </nav>
      )}

      <section
        aria-label="Arena"
        className="sticky top-0 z-10 -mx-4 border-b bg-background/95 px-4 py-2 backdrop-blur"
      >
        <div className="flex items-stretch gap-2">
          <Lugar
            n={1}
            auto={porId(p.lugares[0])}
            onSacar={() => {
              p.onSacarLugar(0)
            }}
          />
          <span className="self-center text-sm font-bold text-muted-foreground" aria-hidden>
            vs
          </span>
          <Lugar
            n={2}
            auto={porId(p.lugares[1])}
            onSacar={() => {
              p.onSacarLugar(1)
            }}
          />
        </div>
        {p.resultado && (
          <div className="mt-1.5">
            <Totales p={p} compacto />
          </div>
        )}
      </section>

      {llenos && (
        <>
          {p.resultado && (
            <section aria-label="Recomendación" className="space-y-2">
              <Recomendacion p={p} />
            </section>
          )}
          <Recorridos p={p} />
          {hayElectrico && <Carga valor={p.lugarCarga} onCambiar={p.onCambiarCarga} />}
          {p.resultado ? (
            <Vs p={p} />
          ) : (
            <Alert variant={p.errores.length ? 'destructive' : 'default'}>
              <AlertTitle>
                {p.errores.length
                  ? 'Corregí los recorridos para ver el resultado'
                  : 'Cargá tu primer recorrido'}
              </AlertTitle>
              <AlertDescription>
                {p.errores.length
                  ? 'No calculo nada hasta que los datos marcados sean válidos.'
                  : sinDatos
                    ? 'Poné la distancia y cuántas veces por semana lo hacés, y te muestro el resultado.'
                    : 'Completá la distancia y las veces por semana (de 1 a 14).'}
              </AlertDescription>
            </Alert>
          )}
        </>
      )}

      <section aria-labelledby="t-catalogo" className="space-y-1.5">
        <h2 id="t-catalogo" className="text-sm font-semibold">
          Catálogo{' '}
          <span className="font-normal text-muted-foreground">
            · tocá un auto para ponerlo o sacarlo
            {llenos ? ' (con los dos lugares llenos, un tercer auto reemplaza al Auto 2)' : ''}
          </span>
        </h2>
        <ul className="grid gap-1.5 md:grid-cols-2">
          {p.catalogo.map((a) => {
            const i = p.lugares.indexOf(a.id)
            return (
              <FilaAuto
                key={a.id}
                auto={a}
                lugar={i === -1 ? null : (i as 0 | 1)}
                onTocar={() => {
                  if (i === -1) p.onTocarAuto(a.id)
                  else p.onSacarLugar(i as 0 | 1)
                }}
              />
            )
          })}
        </ul>
      </section>
    </main>
  )
}

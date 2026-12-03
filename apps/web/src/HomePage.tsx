import { ENGINE_VERSION } from '@ctu/engine'
import { DATA_VERSION } from '@ctu/data'
import { Card, CardContent, CardHeader, CardTitle } from '@ctu/ui/components/card'

export function HomePage(): React.JSX.Element {
  return (
    <main className="mx-auto flex min-h-svh max-w-2xl flex-col justify-center gap-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle>
            <h1 className="text-2xl font-semibold">Comparador de transporte</h1>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>Estamos armando la web que te dice qué medio de transporte te conviene en Uruguay.</p>
        </CardContent>
      </Card>
      <footer className="text-muted-foreground text-sm">{`Motor ${ENGINE_VERSION} · Datos ${DATA_VERSION}`}</footer>
    </main>
  )
}

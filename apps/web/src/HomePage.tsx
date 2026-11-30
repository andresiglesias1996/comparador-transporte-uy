import { ENGINE_VERSION } from '@ctu/engine'
import { DATA_VERSION } from '@ctu/data'

// Página de inicio provisional (SPEC-001): se reemplaza con la primera pantalla real.
export function HomePage(): React.JSX.Element {
  return (
    <main>
      <h1>Comparador de transporte</h1>
      <p>Estamos armando la web que te dice qué medio de transporte te conviene en Uruguay.</p>
      <footer>{`Motor ${ENGINE_VERSION} · Datos ${DATA_VERSION}`}</footer>
    </main>
  )
}

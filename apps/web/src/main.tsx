import '@ctu/ui/globals.css'
import { createRoot } from 'react-dom/client'
import { HomePage } from './HomePage'

const elemento = document.getElementById('root')

if (elemento) {
  const root = createRoot(elemento)
  // En producción `import.meta.env.DEV` es `false` y Vite elimina la galería del build.
  if (import.meta.env.DEV && window.location.pathname === '/galeria') {
    void import('./galeria/Galeria').then(({ Galeria }) => {
      root.render(<Galeria />)
    })
  } else {
    root.render(<HomePage />)
  }
}

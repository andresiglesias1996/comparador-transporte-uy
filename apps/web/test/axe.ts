import axe from 'axe-core'

/**
 * Devuelve las violaciones de accesibilidad de un elemento renderizado.
 * El contraste de color se apaga porque jsdom no calcula estilos: se revisa en la galería y en los E2E.
 */
export async function violacionesA11y(elemento: Element): Promise<axe.Result[]> {
  const resultado = await axe.run(elemento, { rules: { 'color-contrast': { enabled: false } } })
  return resultado.violations
}

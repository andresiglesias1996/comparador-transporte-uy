import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 375, height: 720 } })

test('E-7 CA-12 en 375 px se eligen dos autos, se carga un recorrido y se ven los resultados sin scroll horizontal', async ({
  page,
}) => {
  await page.goto('/')
  const catalogo = page.getByRole('region', { name: /Catálogo/ })
  await catalogo.getByRole('button', { name: /^BYD Seagull EV300/ }).click()
  await catalogo.getByRole('button', { name: /^Chevrolet Onix LT 1\.0/ }).click()
  await page.getByLabel('Distancia (km)').fill('20')
  await page.getByLabel('Veces por semana').fill('5')

  await expect(page.getByText('Te conviene el BYD Seagull EV300')).toBeVisible()
  await expect(page.getByRole('table')).toBeVisible()

  const desborde = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(desborde).toBeLessThanOrEqual(0)
})

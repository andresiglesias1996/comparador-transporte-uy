import { expect, test } from '@playwright/test'

test('E-8 la página de inicio es el comparador y muestra las versiones', async ({ page }) => {
  await page.goto('/')
  await expect(
    page.getByRole('heading', { level: 1, name: '¿Qué auto te conviene?' }),
  ).toBeVisible()
  await expect(page.getByText('Motor 0.1.0 · Datos 0.1.0')).toBeVisible()
})

test('E-9 CA-13 en producción /galeria muestra la portada y no la galería', async ({ page }) => {
  await page.goto('/galeria')
  await expect(
    page.getByRole('heading', { level: 1, name: '¿Qué auto te conviene?' }),
  ).toBeVisible()
  await expect(page.getByText('Galería de prototipos')).toHaveCount(0)
})

test('E-1 un vs de punta a punta: Seagull contra Onix LT con 20 km, 5 veces por semana', async ({
  page,
}) => {
  await page.goto('/')
  const catalogo = page.getByRole('region', { name: /Catálogo/ })
  await catalogo.getByRole('button', { name: /^BYD Seagull EV300/ }).click()
  await catalogo.getByRole('button', { name: /^Chevrolet Onix LT 1\.0/ }).click()
  await page.getByLabel('Distancia (km)').fill('20')
  await page.getByLabel('Veces por semana').fill('5')
  await expect(page.getByText('Te conviene el BYD Seagull EV300')).toBeVisible()
  await expect(page.getByText(/866,67 km por mes/)).toBeVisible()
  await expect(page.getByRole('list', { name: 'Total por mes de cada auto' })).toContainText(
    '$ 7.839',
  )
  await expect(page.getByRole('list', { name: 'Total por mes de cada auto' })).toContainText(
    '$ 14.011',
  )
})

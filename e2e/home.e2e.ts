import { expect, test } from '@playwright/test'

test('E-8 la página de inicio muestra el título y las versiones', async ({ page }) => {
  await page.goto('/')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Comparador de transporte' }),
  ).toBeVisible()
  await expect(page.getByText('Motor 0.1.0 · Datos 0.1.0')).toBeVisible()
})

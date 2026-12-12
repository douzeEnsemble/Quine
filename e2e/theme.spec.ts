import { expect, test, type Page } from '@playwright/test'
import { gotoFresh } from './helpers'

async function choose(page: Page, name: 'Auto' | 'Clair' | 'Sombre') {
  await page.getByRole('button', { name: 'Apparence et accessibilité' }).click()
  await page.getByRole('radio', { name }).check()
  await page.getByRole('button', { name: 'Fermer' }).click()
}

async function expectChoice(page: Page, name: 'Auto' | 'Clair' | 'Sombre') {
  await page.getByRole('button', { name: 'Apparence et accessibilité' }).click()
  await expect(page.getByRole('radio', { name })).toBeChecked()
  await page.getByRole('button', { name: 'Fermer' }).click()
}

test.describe('Thème clair/sombre', () => {
  test.beforeEach(async ({ page }) => {
    await gotoFresh(page)
  })

  test('démarre en mode automatique et permet de forcer clair puis sombre', async ({ page }) => {
    await expectChoice(page, 'Auto')
    await choose(page, 'Clair')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await choose(page, 'Sombre')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await choose(page, 'Auto')
    await expectChoice(page, 'Auto')
  })

  test('retient le thème choisi après rechargement', async ({ page }) => {
    await choose(page, 'Sombre')
    await page.reload()
    await expectChoice(page, 'Sombre')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  })

  test('respecte la préférence système en mode automatique', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.reload()
    await expectChoice(page, 'Auto')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  })
})

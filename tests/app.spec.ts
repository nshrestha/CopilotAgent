import { expect, test } from '@playwright/test'

test('navigates between pages and updates the active navigation item', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Welcome home' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')

  await page.getByRole('link', { name: 'About us' }).click()
  await expect(page).toHaveURL('/about')
  await expect(page.getByRole('heading', { name: 'About us' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'About us' })).toHaveAttribute('aria-current', 'page')

  await page.goBack()
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: 'Welcome home' })).toBeVisible()
})

test('toggles between light and dark themes', async ({ page }) => {
  await page.goto('/')

  const app = page.locator('.app')
  const toggle = page.getByRole('button', { name: 'Switch to dark theme' })
  await expect(app).toHaveAttribute('data-theme', 'light')
  await toggle.click()
  await expect(app).toHaveAttribute('data-theme', 'dark')
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toHaveAttribute('aria-pressed', 'true')
})

test('shows a not-found page for unknown routes and can return home', async ({ page }) => {
  await page.goto('/missing-page')

  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await page.getByRole('link', { name: 'Return home' }).click()
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: 'Welcome home' })).toBeVisible()
})

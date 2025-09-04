import { test, expect } from '@playwright/test'

test('nav + home hero', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Krishna Mahajan' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Krishna')
})

test('dark mode toggle', async ({ page }) => {
  await page.goto('/')
  const toggle = page.getByRole('button', { name: /toggle theme/i })
  await toggle.click()
  await expect(page.locator('body')).toBeVisible()
})

test('navigate to contact and submit form (client)', async ({ page }) => {
  await page.goto('/contact')
  await page.getByPlaceholder('Name').fill('Test User')
  await page.getByPlaceholder('Email').fill('test@example.com')
  await page.getByPlaceholder('Message').fill('Hello!')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByRole('status')).toContainText('Thanks')
})

test('404 page', async ({ page }) => {
  await page.goto('/nope', { waitUntil: 'domcontentloaded' })
  await expect(page.getByText('Page not found')).toBeVisible()
})


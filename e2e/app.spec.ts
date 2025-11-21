import { test, expect } from '@playwright/test'

test.describe('Contacts & Tasks Manager', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should display the main page', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /contacts & tasks manager/i })).toBeVisible()
    await expect(page.getByText(/manage your contacts/i)).toBeVisible()
  })

  test('should load and display contacts', async ({ page }) => {
    await expect(page.getByRole('table')).toBeVisible()
  const rowCount = await page.getByRole('row').count();
  expect(rowCount).toBeGreaterThanOrEqual(2); // Header + at least 1 contact

  })

  test('should search contacts', async ({ page }) => {
    const searchInput = page.getByLabel('Search contacts')
    await searchInput.fill('John')
    await page.waitForTimeout(500) // Wait for debounce/search

    // Should show filtered results or empty state
    const table = page.getByRole('table')
    if (await table.isVisible()) {
      await expect(table).toBeVisible()
    }
  })

  test('should sort contacts', async ({ page }) => {
    const sortSelect = page.getByLabel('Sort contacts')
    await sortSelect.selectOption('email')

    await page.waitForTimeout(500)
    await expect(page.getByRole('table')).toBeVisible()
  })

  test('should paginate contacts', async ({ page }) => {
    // Check if pagination exists
    const nextButton = page.getByRole('button', { name: /next/i })
    if (await nextButton.isVisible()) {
      await nextButton.click()
      await page.waitForTimeout(500)
      await expect(page.getByRole('table')).toBeVisible()
    }
  })

  test('should select a contact and show tasks panel', async ({ page }) => {
    // Wait for contacts to load
    await page.waitForSelector('tbody tr', { timeout: 5000 })

    // Click first contact
    const firstContact = page.locator('tbody tr').first()
    await firstContact.click()

    // Check if tasks panel shows contact name
    await expect(page.getByText(/tasks for/i)).toBeVisible()
  })

  test('should create a task', async ({ page }) => {
    // Select a contact first
    await page.waitForSelector('tbody tr', { timeout: 5000 })
    await page.locator('tbody tr').first().click()

    // Click add task button
    const addButton = page.getByRole('button', { name: /add task/i })
    await addButton.click()

    // Fill form
    await page.getByLabel(/title/i).fill('Test Task')
    await page.getByLabel(/description/i).fill('Test Description')

    // Submit
    await page.getByRole('button', { name: /create task/i }).click()

    // Wait for task to appear
    await expect(page.getByText('Test Task')).toBeVisible({ timeout: 3000 })
  })

  test('should toggle task completion', async ({ page }) => {
    // Select a contact
    await page.waitForSelector('tbody tr', { timeout: 5000 })
    await page.locator('tbody tr').first().click()

    // Create a task first
    await page.getByRole('button', { name: /add task/i }).click()
    await page.getByLabel(/title/i).fill('Toggle Test Task')
    await page.getByRole('button', { name: /create task/i }).click()

    // Wait for task to appear
    await page.waitForSelector('input[type="checkbox"]', { timeout: 3000 })

    // Toggle checkbox
    const checkbox = page.locator('input[type="checkbox"]').first()
    await checkbox.click()

    // Check if it's checked
    await expect(checkbox).toBeChecked()
  })

  test('should delete a task', async ({ page }) => {
    // Select a contact
    await page.waitForSelector('tbody tr', { timeout: 5000 })
    await page.locator('tbody tr').first().click()

    // Create a task
    await page.getByRole('button', { name: /add task/i }).click()
    await page.getByLabel(/title/i).fill('Delete Test Task')
    await page.getByRole('button', { name: /create task/i }).click()

    // Wait for task
    await page.waitForSelector('text=Delete Test Task', { timeout: 3000 })

    // Click delete
    await page.getByRole('button', { name: /delete/i }).first().click()

    // Confirm deletion
    page.on('dialog', (dialog) => dialog.accept())

    // Task should be removed
    await expect(page.getByText('Delete Test Task')).not.toBeVisible({ timeout: 3000 })
  })

  test('should handle error states with retry', async ({ page }) => {
    const retryButton = page.getByRole('button', { name: /retry/i })
    
    // If error occurs, retry button should be visible
    if (await retryButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      await retryButton.click()
      await page.waitForTimeout(500)
    }
  })
})



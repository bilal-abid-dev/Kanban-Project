import { test, expect } from '@playwright/test';

test.describe('Kanban Board E2E Tests', () => {
  test('loads with dummy data', async ({ page }) => {
    await page.goto('/');
    
    // Check that 5 columns are present
    const columns = await page.locator('[class*="bg-gray-100"]').count();
    expect(columns).toBe(5);
    
    // Check that the first column has cards
    const firstColumnCards = await page.locator('[class*="bg-gray-100"]').first().locator('[class*="bg-white"]').count();
    expect(firstColumnCards).toBeGreaterThan(0);
  });

  test('responsive layout works on different screen sizes', async ({ page }) => {
    await page.goto('/');
    
    // Test mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    const mobileColumns = await page.locator('[class*="bg-gray-100"]').count();
    expect(mobileColumns).toBe(5);
    
    // Test tablet view
    await page.setViewportSize({ width: 768, height: 1024 });
    const tabletColumns = await page.locator('[class*="bg-gray-100"]').count();
    expect(tabletColumns).toBe(5);
    
    // Test desktop view
    await page.setViewportSize({ width: 1920, height: 1080 });
    const desktopColumns = await page.locator('[class*="bg-gray-100"]').count();
    expect(desktopColumns).toBe(5);
  });

  test('adds a new card to a column', async ({ page }) => {
    await page.goto('/');
    
    // Click the "Add Card" button in the first column (text may be "Add" on mobile)
    const firstColumn = page.locator('[class*="bg-gray-100"]').first();
    const addButton = firstColumn.getByText(/Add/);
    await addButton.click();
    
    // Fill in the form
    await firstColumn.getByPlaceholder('Card title').fill('New Test Card');
    await firstColumn.getByPlaceholder('Card details (optional)').fill('Test details');
    
    // Submit the form
    await firstColumn.getByText('Add').click();
    
    // Verify the new card appears
    await expect(firstColumn.getByText('New Test Card')).toBeVisible();
    await expect(firstColumn.getByText('Test details')).toBeVisible();
  });

  test('deletes a card from a column', async ({ page }) => {
    await page.goto('/');
    
    const firstColumn = page.locator('[class*="bg-gray-100"]').first();
    const initialCardCount = await firstColumn.locator('[class*="bg-white"]').count();
    
    // Click the delete button on the first card
    const firstCard = firstColumn.locator('[class*="bg-white"]').first();
    await firstCard.getByLabel('Delete card').click();
    
    // Verify the card count decreased
    const newCardCount = await firstColumn.locator('[class*="bg-white"]').count();
    expect(newCardCount).toBe(initialCardCount - 1);
  });

  test('renames a column', async ({ page }) => {
    await page.goto('/');
    
    const firstColumn = page.locator('[class*="bg-gray-100"]').first();
    const columnTitle = firstColumn.locator('h2');
    
    // Click on the column title to edit
    await columnTitle.click();
    
    // Change the title
    const titleInput = firstColumn.getByRole('textbox');
    await titleInput.fill('Renamed Column');
    
    // Save the changes
    await firstColumn.getByText('✓').click();
    
    // Verify the new title
    await expect(firstColumn.getByText('Renamed Column')).toBeVisible();
  });

  test('drags and drops a card between columns', async ({ page }) => {
    await page.goto('/');
    
    const columns = page.locator('[class*="bg-gray-100"]');
    const firstColumn = columns.nth(0);
    const secondColumn = columns.nth(1);
    
    // Get initial card counts
    const firstColumnInitialCount = await firstColumn.locator('[class*="bg-white"]').count();
    const secondColumnInitialCount = await secondColumn.locator('[class*="bg-white"]').count();
    
    // Drag the first card from the first column to the second column
    const firstCard = firstColumn.locator('[class*="bg-white"]').first();
    
    await firstCard.dragTo(secondColumn);
    
    // Wait for the drag to complete
    await page.waitForTimeout(500);
    
    // Verify the card moved
    const firstColumnNewCount = await firstColumn.locator('[class*="bg-white"]').count();
    const secondColumnNewCount = await secondColumn.locator('[class*="bg-white"]').count();
    
    expect(firstColumnNewCount).toBe(firstColumnInitialCount - 1);
    expect(secondColumnNewCount).toBe(secondColumnInitialCount + 1);
  });

  test('cancels adding a card', async ({ page }) => {
    await page.goto('/');
    
    const firstColumn = page.locator('[class*="bg-gray-100"]').first();
    
    // Click the "Add Card" button (text may be "Add" on mobile)
    const addButton = firstColumn.getByText(/Add/);
    await addButton.click();
    
    // Fill in some data
    await firstColumn.getByPlaceholder('Card title').fill('Cancelled Card');
    
    // Click cancel
    await firstColumn.getByText('Cancel').click();
    
    // Verify the form is closed and card was not added
    await expect(firstColumn.getByPlaceholder('Card title')).not.toBeVisible();
    await expect(firstColumn.getByText('Cancelled Card')).not.toBeVisible();
  });
});
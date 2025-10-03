import { test, expect } from '@playwright/test';
import { login } from '../utils/login';
import testcase from '../test-data/testData.json';

test.describe('Demo App - Data Driven Tests', () => {
  // Login before each test
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  for (const tc of testcase) {
    test(`Verify task "${tc.task}" in ${tc.column} for ${tc.menuItem}`, async ({ page }) => {

      // Step 2: navigate to menu item (e.g., Web Application)
      await page.click(`button:has-text("${tc.menuItem}")`);

      // Step 3: locate the column (To Do)
      const column = page.locator(`h2:has-text("${tc.column}")`);
      await expect(column).toBeVisible();

      // Step 4: check if the task is inside that column
      const taskCard = column.locator(`.. >> .flex.flex-col.gap-3 >> .bg-white:has(h3:text("${tc.task}"))`);
      await expect(taskCard).toBeVisible();

      // Step 5: validate tags
      for (const tag of tc.tags) {
        await expect(taskCard.locator(`.flex.flex-wrap.gap-2.mb-3 span:has-text("${tag}")`)).toHaveText(tag);
      }
    });
  }
});

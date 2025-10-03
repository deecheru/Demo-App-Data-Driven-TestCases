import { Page } from '@playwright/test';
import { testConfig } from '../config/test-config';

export async function login(page: Page) {
  await page.goto('/');
  await page.fill('#username', testConfig.credentials.username);
  await page.fill('#password', testConfig.credentials.password);
  await page.click('button:has-text("Sign in")');
}

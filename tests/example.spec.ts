import { test, expect } from '@playwright/test';
import { saveScreenshot } from './helpers/save-screenshot';

const sleep = (ms: number): Promise<void> => 
  new Promise((resolve) => setTimeout(resolve, ms));

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const testCaseName = 'CP001_HasTitle';
  let counter = 1;

  await sleep(3000); // Waits for 2000ms (2 seconds)

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
  await saveScreenshot(page, testCaseName, counter++);

  await sleep(3000); // Waits for 2000ms (2 seconds)
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();
  await sleep(3000); // Waits for 2000ms (2 seconds)

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  await sleep(3000); // Waits for 2000ms (2 seconds)
});

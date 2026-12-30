import { test, expect } from '@playwright/test';
import { saveScreenshot } from './helpers/save-screenshot';

const sleep = (ms: number): Promise<void> => 
  new Promise((resolve) => setTimeout(resolve, ms));


test('test', async ({ page }) => {
  await page.goto('https://omnipizza-frontend.onrender.com/');
  
  await sleep(3000);
  await page.getByTestId('market-MX').click();
  await page.getByTestId('username-desktop').click();  
  await page.getByTestId('username-desktop').fill('');
  await page.getByTestId('toggle-password').click();  
  await page.getByTestId('password-desktop').fill('');

  await sleep(6000);
  await page.getByTestId('username-desktop').fill('standard_user');  
  
  await sleep(6000);
  await page.getByTestId('password-desktop').fill('pizza123');
  
  await sleep(6000);
  await page.getByTestId('login-button-desktop').click();
  
  await sleep(6000);
  await page.getByTestId('category-veggie').click();
  await sleep(6000);
  await page.getByTestId('category-meat').click();
  
});
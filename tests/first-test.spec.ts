import { test, expect} from "@playwright/test"
import { saveScreenshot } from './helpers/save-screenshot';

const sleep = (ms: number): Promise<void> => 
  new Promise((resolve) => setTimeout(resolve, ms));

test('test', async ({ page }) => {

  const testCaseName = 'TC001_ValidateLogIn';
  let i = 1;
    await page.goto('https://omnipizza-frontend.onrender.com/');    
    await page.getByTestId('market-MX').click();
    await page.getByTestId('username-desktop').click();
    await page.getByTestId('username-desktop').fill('standard_user');    
    await page.getByTestId('toggle-password').click();    
    await page.getByTestId('password-desktop').fill('pizza123');
    await saveScreenshot(page, testCaseName, i++);
    await sleep(5000);
    
    await page.getByTestId('login-button-desktop').click();
    await page.getByTestId('category-veggie').click();
    await saveScreenshot(page, testCaseName, i++);
    await sleep(5000);
    
});
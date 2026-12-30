import { test, expect} from "@playwright/test"
import { saveScreenshot } from './helpers/save-screenshot';

const sleep = (ms: number): Promise<void> => 
  new Promise((resolve) => setTimeout(resolve, ms));

test('test', async ({ page }) => {
    await page.goto('https://omnipizza-frontend.onrender.com/');
    await sleep(5000);
    
    await page.getByTestId('market-MX').click();
    await page.getByTestId('username-desktop').fill('');
    await page.getByTestId('password-desktop').fill('');
    await sleep(5000);

    await page.getByTestId('username-desktop').fill('standard_user');    
    await page.getByTestId('toggle-password').click();
    await sleep(5000);
    
    await page.getByTestId('password-desktop').fill('pizza123');
    await sleep(5000);
    
    await page.getByTestId('login-button-desktop').click();
    await sleep(15000); 
});
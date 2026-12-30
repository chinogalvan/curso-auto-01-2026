import { test, expect} from "@playwright/test"
import { saveScreenshot } from './helpers/save-screenshot';
import { sleep } from './helpers/sleep';

test('test', async ({ page }) => { 
  
  const testCaseName = 'TC001_ValidateLogIn';
  let i = 1;
  
  await sleep(1500);
  await page.goto('https://omnipizza-frontend.onrender.com/');
  

  //await sleep(1500);
  await page.getByTestId('username-desktop').click();
  await page.getByTestId('username-desktop').fill('');
  //await sleep(1500);

  await page.getByTestId('password-desktop').click();
  await page.getByTestId('password-desktop').fill('');
  //await sleep(1500);

  await page.getByTestId('username-desktop').click();
  await page.getByTestId('username-desktop').fill('standard_user');
  //await sleep(1500);

  await page.getByTestId('password-desktop').click();
  await page.getByTestId('password-desktop').fill('pizza123');
  //await sleep(1500);

  await page.getByTestId('toggle-password').click();
  //await sleep(1500);

  await page.getByTestId('market-MX').click();
  await sleep(1500);
  await saveScreenshot(page, testCaseName, i++);
  await sleep(1500);

  await page.getByTestId('login-button-desktop').click();
  await sleep(2000);

  await page.getByTestId('nav-catalog').click();
  await sleep(1500);
  await saveScreenshot(page, testCaseName, i++);
  await sleep(1500);

  await page.getByTestId('nav-profile').click();  
  
});
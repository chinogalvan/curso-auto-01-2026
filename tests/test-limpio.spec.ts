import { test, expect} from "@playwright/test"
import { saveScreenshot } from './helpers/save-screenshot';
import { sleep } from './helpers/sleep';

test.only('test', async ({ page }) => { 
  
  const testCaseName = 'TC001_ValidateLogIn';
  let i = 1;
  
  
  await page.goto('/');  

   
  await page.getByTestId('username-desktop').click();
  await page.getByTestId('username-desktop').fill('');
   

  await page.getByTestId('password-desktop').click();
  await page.getByTestId('password-desktop').fill('');
   

  await page.getByTestId('username-desktop').click();
  await page.getByTestId('username-desktop').fill('standard_user');
   

  await page.getByTestId('password-desktop').click();
  await page.getByTestId('password-desktop').fill('pizza123');
   

  await page.getByTestId('toggle-password').click();
   

  await page.getByTestId('market-MX').click();
   
  await saveScreenshot(page, testCaseName, i++);
   

  await page.getByTestId('login-button-desktop').click();
  await sleep(2000);

  await page.getByTestId('nav-catalog').click();
   
  await saveScreenshot(page, testCaseName, i++);
   

  await page.getByTestId('nav-profile').click();  
  
});
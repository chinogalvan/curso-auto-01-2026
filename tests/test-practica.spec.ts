import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://automationexercise.com/');
//   await page.getByRole('link', { name: ' Signup / Login' }).click();
//   await page.getByRole('button', { name: 'Signup' }).click();
//   await page.getByRole('textbox', { name: 'Name' }).fill('Alberto ');
//   await page.getByRole('textbox', { name: 'Name' }).click();
//   await page.getByRole('textbox', { name: 'Name' }).fill('Alberto Galvan');
//   await page.getByRole('textbox', { name: 'Name' }).press('Tab');
//   await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill('prueba@prueba.com');
//   await page.getByRole('button', { name: 'Signup' }).click();
//   await page.getByRole('button', { name: 'Signup' }).click();
//   await page.getByRole('link', { name: 'Go to shopping options for' }).click();
//   await page.locator('#hd-modal-background').click();
// });
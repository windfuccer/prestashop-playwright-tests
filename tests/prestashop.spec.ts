import { test, expect } from '@playwright/test';

test('Open Prestashop demo and navigate', async ({ page }) => {
  // Otvori demo
  await page.goto('https://demo.prestashop.com/');

  // Uđi u iframe
  const iframe = page.frameLocator('#framelive');

  // Sačekaj dok se pojavi Sign in dugme
  await iframe.getByRole('link', { name: 'Sign in', exact: true }).waitFor();

  // Klik na Sign in
  await iframe.getByRole('link', { name: 'Sign in', exact: true }).click();

  // Provera da se login forma pojavila
  await expect(iframe.locator('#login-form')).toBeVisible();
});

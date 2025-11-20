import { test, expect } from '@playwright/test';

test('User can register and then login with same credentials', async ({ page }) => {
  const timestamp = Date.now();
  const email = `test@mail.com`;
  const firstName = 'Test';
  const lastName = 'User';
  const password = 'PEtaRR9801';

  await page.goto('https://demo.prestashop.com/');
  const iframe = page.frameLocator('#framelive');


  await iframe.getByRole('link', { name: 'Sign in', exact: true }).click();

  await iframe.getByRole('link', { name: /No account/ }).click();

  await iframe.getByLabel('Mr.').check();
  await iframe.getByLabel('First name').fill(firstName);
  await iframe.getByLabel('Last name').fill(lastName);
  await iframe.getByLabel('Email').fill(email);
  await iframe.getByLabel('Password').fill(password);

  await iframe
    .getByLabel(/I agree to the terms and conditions and the privacy policy/)
    .click();
  await iframe.getByLabel(/Customer data privacy/).click();

  await iframe.getByRole('button', { name: 'Save' }).click();

  await expect(
    iframe.getByRole('link', { name: `${firstName} ${lastName}` })
  ).toBeVisible({ timeout: 20000 });

  await iframe.locator('a[title="Log me out"]').click();


  await iframe.getByRole('link', { name: 'Sign in', exact: true }).click();

  await iframe.getByLabel('Email').fill(email);
  await iframe.getByLabel('Password').fill(password);

  await iframe.getByRole('button', { name: 'Sign in' }).click();

  
  await expect(
    iframe.getByRole('link', { name: `${firstName} ${lastName}` })
  ).toBeVisible({ timeout: 20000 });

  console.log('Successfully registered and logged in with:', email);
});

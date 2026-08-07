import { test, expect } from '@playwright/test';
import { RegisterPage } from '../POM/RegisterPage';

test.describe('Registration Flow', () => {
  let registerPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    await registerPage.navigate();
  });

  test('Registration First User From Ukraine', async ({ page }) => {
    await registerPage.fillFirstName();
    await registerPage.fillLastName();
    await registerPage.fillEmail();
    await registerPage.fillPassword();
    await registerPage.fillCity();
    await registerPage.selectCountry();
    await registerPage.fillPhone();
    await registerPage.fillStreet();
    await registerPage.fillZipCode();
    await registerPage.acceptRegistration();
    await registerPage.succesfulRegistrationMessage();
    await expect(page).toHaveURL('/login', { timeout: 3000 });
  });
});

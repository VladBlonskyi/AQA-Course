import { expect } from '@playwright/test';

export class RegisterPage {
  constructor(page) {
    this.page = page;
    this.registrationBtn = page.locator('[id="login-register-button"]');
    this.firstNameField = page.locator('[id="register-first-name"]');
    this.lastNameField = page.locator('[id="register-last-name"]');
    this.emailField = page.locator('[id="register-email"]');
    this.passwordField = page.locator('[id="register-password"]');
    this.cityField = page.locator('[id="register-city"]');
    this.countryField = page.locator('[id="register-country"]');
    this.phoneField = page.locator('[id="register-phone"]');
    this.streetAndHouseField = page.locator('[id="register-street"]');
    this.zipCodeField = page.locator('[id="register-zip"]');
    this.acceptRegisterBtn = page.locator('[id="register-button"]');
    this.successMessage = page.getByText('🎉 Registration successful! Redirecting to login...');
  }
  async navigate() {
    await this.page.goto('/login');
    await this.registrationBtn.click();
  }
  async fillFirstName() {
    await this.firstNameField.click();
    await this.firstNameField.fill('Vlad');
  }
  async fillLastName() {
    await this.lastNameField.click();
    await this.lastNameField.fill('Blon');
  }
  async fillEmail() {
    await this.emailField.click();
    await this.emailField.fill('vlad@ukr.net');
  }
  async fillPassword() {
    await this.passwordField.click();
    await this.passwordField.fill('123456');
  }
  async fillCity() {
    await this.cityField.click();
    await this.cityField.fill('Kyiv');
  }
  async selectCountry() {
    await this.countryField.click();
    await this.countryField.selectOption('Ukraine');
  }
  async fillPhone() {
    await this.phoneField.click();
    await this.phoneField.fill('+380234567891');
  }
  async fillStreet() {
    await this.streetAndHouseField.click();
    await this.streetAndHouseField.fill('Bulachowskogo 30');
  }
  async fillZipCode() {
    await this.zipCodeField.click();
    await this.zipCodeField.fill('03162');
  }
  async acceptRegistration() {
    await this.acceptRegisterBtn.click();
  }
  async succesfulRegistrationMessage() {
    await expect(this.successMessage).toBeVisible({ timeout: 5000 });
  }
}

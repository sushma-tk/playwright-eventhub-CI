import { expect } from '@playwright/test';

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailField = page.getByLabel('Email', { exact: true });
    this.passwordField = page.getByLabel('Password');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
    this.browseEventsLink = page.getByText('Browse Events →');
  }

  async goTo() {
    await this.page.goto('/login');
  }

  async login(email, password) {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.signInButton.click();
  }

  async verifyLoggedIn() {
    await expect(this.browseEventsLink).toBeVisible();
  }
}
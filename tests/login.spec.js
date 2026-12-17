import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('User can log in with valid details', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goTo();
  await loginPage.login(process.env.EVENTHUB_EMAIL, process.env.EVENTHUB_PASSWORD);
  await loginPage.verifyLoggedIn();
});
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const credentials = {
  username: process.env.E2E_USERNAME ?? 'demo_user',
  password: process.env.E2E_PASSWORD ?? 'demo_pass',
};

test.describe('Login flow', () => {
  test('user can authenticate with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);

    await expect(page).toHaveURL(/.*dashboard/);
  });
});

import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';

const featureFlag = process.env.E2E_FEATURE_FLAG ?? 'default';

test.describe('Dashboard smoke', () => {
  test('critical widgets render', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);

    await dashboardPage.goto();
    await dashboardPage.validateHeroBanner();
    await dashboardPage.validateStats();

    expect.soft(featureFlag).toBeTruthy();
  });
});

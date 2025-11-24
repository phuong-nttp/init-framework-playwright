import type { Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly heroBanner = this.page.getByTestId('hero-banner');
  readonly statsCards = this.page.getByTestId('stats-card');

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/dashboard');
  }

  async validateHeroBanner() {
    await this.heroBanner.waitFor({ state: 'visible' });
  }

  async validateStats() {
    await this.statsCards.first().waitFor({ state: 'visible' });
  }
}

class DashboardPage {
  constructor(page) {
    this.page = page;
    this.heroBanner = page.getByTestId('hero-banner');
    this.statsCards = page.getByTestId('stats-card');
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

module.exports = { DashboardPage };

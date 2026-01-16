/**
 * LoginPage - Page Object Model for Login functionality
 */
class LoginPage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to login page
   */
  async goto(baseURL) {
    await this.page.goto(baseURL, {
      waitUntil: 'networkidle',
      timeout: 60000,
    });
  }

  /**
   * Click on Connect Wallet button
   */
  async clickConnectWallet() {
    const connectWalletBtn = this.page.locator('button:has-text("Connect your wallet"), button:has-text("Connect Wallet")').first();
    await connectWalletBtn.waitFor({ state: 'visible', timeout: 10000 });
    await connectWalletBtn.click();
  }

  /**
   * Select Phantom wallet from wallet selection dialog
   */
  async selectPhantomWallet() {
    // Wait for wallet selection dialog
    await this.page.waitForSelector('div[role="dialog"]', { state: 'visible', timeout: 10000 });
    await this.page.waitForTimeout(1000);

    // Click on Phantom wallet option
    const phantomButton = this.page.locator('button:has-text("Phantom"), div[role="button"]:has-text("Phantom")').first();
    await phantomButton.waitFor({ state: 'visible', timeout: 10000 });
    
    try {
      await phantomButton.click({ timeout: 1000 });
    } catch (error) {
      console.log('First click attempt failed, retrying with force:', error);
      await this.page.waitForTimeout(1000);
      await phantomButton.click({ force: true, timeout: 1000 });
    }
  }

  /**
   * Approve connection in Phantom extension popup
   */
  async approvePhantomConnection(context) {
    await this.page.waitForTimeout(1000);
    
    // Wait for Phantom extension popup
    const popupPage = await context.waitForEvent('page', {
      predicate: (page) => page.url().includes('chrome-extension://bfnaelmomeimhlpmgjnjophhpkkoljpa'),
      timeout: 10000,
    });

    // Click Connect button in Phantom popup
    const connectButton = popupPage.locator('button:has-text("Connect"), div[role="button"]:has-text("Connect")').first();
    const isConnectVisible = await connectButton.isVisible().catch(() => false);
    
    if (isConnectVisible) {
      await connectButton.click();
      await this.page.waitForTimeout(1000);
    } else {
      console.log('Connect button not found, wallet might already be connected');
    }
  }

  /**
   * Complete login flow with Phantom wallet
   */
  async loginWithPhantom(context) {
    const isConnectButtonVisible = await this.page.locator('button:has-text("Connect your wallet"), button:has-text("Connect Wallet")').first().isVisible().catch(() => false);
    
    if (isConnectButtonVisible) {
      await this.clickConnectWallet();
      await this.selectPhantomWallet();
      await this.approvePhantomConnection(context);
    } else {
      console.log('Wallet connect button not found, wallet might already be connected');
    }
  }

  /**
   * Check if user is logged in (wallet connected)
   */
  async isLoggedIn() {
    try {
      // Check for wallet address or user menu indicator
      const walletIndicator = this.page.locator('[data-testid="wallet-address"], .wallet-address, button:has-text("0x")').first();
      return await walletIndicator.isVisible({ timeout: 1000 }).catch(() => false);
    } catch {
      return false;
    }
  }
}

module.exports = LoginPage;


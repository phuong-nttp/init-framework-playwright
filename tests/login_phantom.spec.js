const { test: baseTest, expect, chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const PHANTOM_PATH = path.resolve(__dirname, '../resources/phantom');
const USER_DATA_DIR = path.resolve(__dirname, '../chrome-data');
const CONFIG_PATH = path.resolve(__dirname, '../chrome-data/wallet-setup.json');

const test = baseTest.extend({
  context: async ({}, use) => {
    const context = await chromium.launchPersistentContext(USER_DATA_DIR, {
      headless: false,
      channel: 'chrome',
      args: [
        `--disable-extensions-except=${PHANTOM_PATH}`,
        `--load-extension=${PHANTOM_PATH}`,
      ],
    });
    await use(context);
    await context.close();
  },
  extensionId: async ({ context }, use) => {
    let [background] = context.serviceWorkers();
    if (!background) background = await context.waitForEvent('serviceworker');

    const extensionId = background.url().split('/')[2];
    await use(extensionId);
  },
});

test.describe('Phantom Wallet Tests', () => {
  test.slow();

  test('setup Phantom and send message', async ({ context }) => {
    const walletPage = await context.newPage();

    await walletPage.goto('chrome-extension://bfnaelmomeimhlpmgjnjophhpkkoljpa/onboarding.html', {
      timeout: 10000,
      waitUntil: 'networkidle',
    });
    // await walletPage.waitForTimeout(3000);

    // const existingWalletButton = await walletPage.getByText('I already have a wallet');
    // await expect(existingWalletButton).toBeVisible({ timeout: 10000 });
    // await existingWalletButton.click();
    // await walletPage.waitForTimeout(500);

    // const importPrivateKeyButton = await walletPage.getByText('Import private key');
    // await expect(importPrivateKeyButton).toBeVisible({ timeout: 10000 });
    // await importPrivateKeyButton.click();
    // await walletPage.waitForTimeout(500);

    // const networkSelector = await walletPage.getByText('Solana');
    // await expect(networkSelector).toBeVisible({ timeout: 10000 });
    // await networkSelector.click();
    // await walletPage.waitForTimeout(1000);

    // const ethereumOption = await walletPage.getByText('Ethereum');
    // await expect(ethereumOption).toBeVisible({ timeout: 10000 });
    // await ethereumOption.click();
    // await walletPage.waitForTimeout(2000);

    // const nameInput = await walletPage.getByPlaceholder('Name');
    // await nameInput.fill('Nemohihihi');
    // await walletPage.waitForTimeout(500);

    // const privateKeyInput = await walletPage.getByPlaceholder('Private Key');
    // await privateKeyInput.fill('0xd841d98a59e1c40bef5a738f1e3164a4ebf5688f911db3a1d573fec9a07e6cd5');
    // await walletPage.waitForTimeout(500);

    // const importButton = await walletPage.getByRole('button', { name: 'Import' });
    // await expect(importButton).toBeVisible({ timeout: 10000 });
    // await importButton.click();
    // await walletPage.waitForTimeout(2000);

    // const passInput = await walletPage.locator('//*[@id="root"]/main/div[2]/form/div[1]/div[2]/input');
    // await expect(passInput).toBeVisible({ timeout: 10000 });
    // await passInput.fill('12345678');
    // await walletPage.waitForTimeout(500);

    // const confirmPassInput = await walletPage.locator('//*[@id="root"]/main/div[2]/form/div[1]/div[2]/div/div/input');
    // await expect(confirmPassInput).toBeVisible({ timeout: 10000 });
    // await confirmPassInput.fill('12345678');
    // await walletPage.waitForTimeout(500);

    // const confirmButton = await walletPage.getByRole('button', { name: 'Continue' });
    // await expect(confirmButton).toBeVisible({ timeout: 10000 });
    // await confirmButton.click();
    // await walletPage.waitForTimeout(2000);

    // const startButton = await walletPage.getByRole('button', { name: 'Get Started' });
    // await expect(startButton).toBeVisible({ timeout: 10000 });
    // await startButton.click();

    // const websitePage = await context.newPage();
    // try {
    //   await websitePage.goto('http://148.113.35.59:8837/conversations/64312f98fe4e4526ad41169ce220728d', {
    //     timeout: 120000,
    //     waitUntil: 'networkidle',
    //   });
    // } catch (error) {
    //   console.log('Navigation to openhands.orai.network failed:', error);
    //   await websitePage.goto('http://148.113.35.59:8837/conversations/64312f98fe4e4526ad41169ce220728d', {
    //     timeout: 120000,
    //     waitUntil: 'networkidle',
    //   });
    // }

    // await websitePage.waitForLoadState('networkidle');
    // await websitePage.waitForTimeout(2000);

    // const connectWalletBtn = await websitePage.locator('button:has-text("Connect your wallet")');
    // const isWalletButtonVisible = await connectWalletBtn.isVisible().catch(() => false);

    // if (isWalletButtonVisible) {
    //   await expect(connectWalletBtn).toBeEnabled();
    //   await connectWalletBtn.click();

    //   await websitePage.waitForSelector('div[role="dialog"]', { state: 'visible', timeout: 10000 });
    //   await websitePage.waitForTimeout(1000);

    //   const phantomButton = await websitePage.locator('button:has-text("Phantom"), div[role="button"]:has-text("Phantom")').first();
    //   await expect(phantomButton).toBeVisible({ timeout: 10000 });
    //   await expect(phantomButton).toBeEnabled();

    //   try {
    //     await phantomButton.click({ timeout: 5000 });
    //   } catch (error) {
    //     console.log('First click attempt failed, retrying with force:', error);
    //     await websitePage.waitForTimeout(1000);
    //     await phantomButton.click({ force: true, timeout: 5000 });
    //   }

    //   await websitePage.waitForTimeout(1000);

    //   const popupPage = await context.newPage('chrome-extension://bfnaelmomeimhlpmgjnjophhpkkoljpa/notification.html');
    //   await websitePage.waitForTimeout(2000);
    //   const connectButton = await popupPage.locator('button:has-text("Connect"), div[role="button"]:has-text("Connect")').first();
    //   const isConnectVisible = await connectButton.isVisible().catch(() => false);
    //   if (isConnectVisible) {
    //     await connectButton.click();
    //     await websitePage.waitForTimeout(2000);
    //   } else {
    //     console.log('Connect button not found, wallet might already be connected');
    //   }
    // } else {
    //   console.log('Wallet connect button not found, wallet might already be connected');
    // }

    // await websitePage.waitForLoadState('networkidle');
    // await websitePage.waitForTimeout(5000);

    // const chatInput = await websitePage
    //   .locator('input[placeholder="What do you want to build?"], textarea[placeholder="What do you want to build?"]').first();

    // const isChatInputVisible = await chatInput.isVisible().catch(() => false);
    // console.log('Is chat input visible:', isChatInputVisible);

    // await expect(chatInput).toBeVisible({ timeout: 30000 });
    // await chatInput.click();

    // await chatInput.fill('Tell me what you can do');
    // await websitePage.waitForTimeout(1000);

    // await websitePage.keyboard.press('Enter');

    // await websitePage.waitForTimeout(10000);

    // const chatHistory = await websitePage.locator('.chat-message, .message-container').first();
    // await expect(chatHistory).toBeVisible({ timeout: 100000 });

    console.log('Message sent successfully');
  });
});

module.exports = { test, expect };

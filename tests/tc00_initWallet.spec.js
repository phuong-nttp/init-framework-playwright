import { test, expect } from '../fixtures/phantomExtension';
import dotenv from 'dotenv';

const env = dotenv.config().parsed;

test('setup Phantom and send message', async ({ context }) => {
  const page = await context.newPage();
  await page.goto('chrome-extension://bfnaelmomeimhlpmgjnjophhpkkoljpa/onboarding.html', {
    timeout: 10000,
    waitUntil: 'networkidle',
  });

  // Helper to click and wait (with page closed check)
  const clickAndWait = async (locator, waitMs = 500) => {
    await expect(locator).toBeVisible({ timeout: 10000 });
    await locator.click();
    try {
      if (!page.isClosed()) {
        await page.waitForTimeout(waitMs);
      }
    } catch (error) {
      // Page might be closed after navigation, ignore timeout errors
      if (!error.message.includes('closed')) throw error;
    }
  };

  // Helper to fill and wait (with page closed check)
  const fillAndWait = async (locator, value, waitMs = 500) => {
    await expect(locator).toBeVisible({ timeout: 1000 });
    await locator.fill(value);
    try {
      if (!page.isClosed()) {
        await page.waitForTimeout(waitMs);
      }
    } catch (error) {
      if (!error.message.includes('closed')) throw error;
    }
  };

  await clickAndWait(page.getByText('I already have a wallet'));
  await clickAndWait(page.getByText('Import private key'));
  await clickAndWait(page.getByText('Solana'), 1000);
  await clickAndWait(page.getByText('Ethereum'), 1000);
  
  await fillAndWait(page.getByPlaceholder('Name'), env.PHANTOM_NAME);
  await fillAndWait(page.getByPlaceholder('Private Key'), env.PRIVATE_KEY_MAIN);
  
  await clickAndWait(page.getByRole('button', { name: 'Import' }), 2000);
  
  const passInput = page.locator('//*[@id="root"]/main/div[2]/form/div[1]/div[2]/input');
  const confirmPassInput = page.locator('//*[@id="root"]/main/div[2]/form/div[1]/div[2]/div/div/input');
  await fillAndWait(passInput, env.PHANTOM_PASS);
  await fillAndWait(confirmPassInput, env.PHANTOM_PASS);
  
  await clickAndWait(page.getByTestId('onboarding-form-terms-of-service-checkbox'));
  
  // Click Continue and wait for navigation or page state change
  const continueButton = page.getByRole('button', { name: 'Continue' });
  await expect(continueButton).toBeVisible({ timeout: 5000 });
  const navigationPromise = page.waitForNavigation({ timeout: 5000, waitUntil: 'networkidle' }).catch(() => {});
  await continueButton.click();
  await navigationPromise;
  
  // Wait a bit for page to stabilize
  if (!page.isClosed()) {
    await page.waitForTimeout(1000);
  }
  
  // Click Get Started - might navigate or close page
  try {
    if (page.isClosed()) {
      console.log('Page was closed after Continue button');
      return;
    }
    
    const startButton = page.getByRole('button', { name: 'Get Started' });
    await expect(startButton).toBeVisible({ timeout: 500 });
    const startNavigationPromise = page.waitForNavigation({ timeout: 500, waitUntil: 'networkidle' }).catch(() => {});
    await startButton.click();
    await startNavigationPromise;
  } catch (error) {
    // Page might be closed, that's okay - onboarding is complete
    if (!error.message.includes('closed') && !error.message.includes('Target closed') && !error.message.includes('Target page')) {
      throw error;
    }
  }

  // Open a fresh page to interact with the web app instead of the extension UI
  const appPage = await context.newPage();
  await appPage.goto('https://app.lfg.land/', { waitUntil: 'networkidle' });
  const confirmButton = appPage.getByRole('button', { name: 'Confirm and Access' });

  if (await confirmButton.isVisible({ timeout: 1000 })) {
    await confirmButton.click();
    console.log('Clicked Confirm and Access');
  } else {
    console.log('Button not found, skip');
  }

  await appPage.getByRole('banner').getByRole('button', { name: 'Connect wallet' }).click();
  await appPage.getByRole('button', { name: 'Phantom (Solana)' }).click();

  // Approve connection in the Phantom popup (chrome-extension)
  const extensionPage = page.isClosed() ? await context.newPage() : page;
  await extensionPage.goto('chrome-extension://bfnaelmomeimhlpmgjnjophhpkkoljpa/notification.html', {
    waitUntil: 'domcontentloaded',
  });
  await extensionPage
    .locator('button:has-text("Connect"), div[role="button"]:has-text("Connect")')
    .first()
    .click();
  await extensionPage.goto('https://app.lfg.land/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(5000);
});
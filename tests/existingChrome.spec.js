import { test, expect, chromium } from '@playwright/test';

/** @type {string[]} */
const cdpEndpoints = [
  process.env.CDP_ENDPOINT,
  'http://127.0.0.1:9222',
  'http://localhost:9222',
].filter((endpoint) => typeof endpoint === 'string');

/**
 * @returns {Promise<import('@playwright/test').Browser>}
 */
async function connectWithFallback() {
  let lastError;
  for (const endpoint of cdpEndpoints) {
    try {
      console.log(`Attempting CDP connection via ${endpoint}`);
      return await chromium.connectOverCDP(endpoint);
    } catch (err) {
      lastError = err;
      const message = err instanceof Error ? err.message : String(err);
      console.warn(`CDP connection failed for ${endpoint}: ${message}`);
    }
  }

  const failureMessage =
    [
      'Unable to connect to any existing Chromium instance over CDP.',
      'Ensure Chrome is running with --remote-debugging-port and reachable.',
      lastError ? `Last error: ${lastError instanceof Error ? lastError.stack ?? lastError.message : String(lastError)}` : undefined,
    ]
      .filter(Boolean)
      .join(' ');

  throw new Error(failureMessage);
}

/** @type {import('@playwright/test').Browser} */
let browser;

test.beforeAll(async () => {
  browser = await connectWithFallback();
});

test.afterAll(async () => {
  await browser.close();
});

test('connect to existing chrome, open SOL market, and verify UI', async () => {
  let context = browser.contexts()[0];
  if (!context) {
    context = await browser.newContext();
  }

  let page = context.pages()[0];
  if (!page) {
    page = await context.newPage();
  }

  await page.goto('https://app.lfg.land/trade/SOL-USD', {
    waitUntil: 'load',
    timeout: 30_000,
  });

  await expect(page.getByText('Trade', { exact: false })).toBeVisible();
  await expect(page.getByText('Vault', { exact: false })).toBeVisible();
  await page.waitForTimeout(10000);
});


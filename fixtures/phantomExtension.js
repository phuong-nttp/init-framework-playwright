import { test as base, chromium } from '@playwright/test';
import path from 'path';

/**
 * Phantom Extension Fixture
 * 
 * This fixture provides a Playwright context with the Phantom extension pre-loaded.
 * 
 * Usage (ES6):
 * ```javascript
 * import { test, expect } from '../fixtures/phantomExtension';
 * 
 * test('my test with Phantom', async ({ context, extensionId }) => {
 *   const page = await context.newPage();
 *   // Your test code here
 * });
 * ```
 * 
 * Usage (CommonJS):
 * ```javascript
 * const { test, expect } = require('../fixtures/phantomExtension');
 * ```
 * 
 * Available fixtures:
 * - context: Browser context with Phantom extension loaded
 * - extensionId: The extension ID (e.g., 'bfnaelmomeimhlpmgjnjophhpkkoljpa')
 */
export const test = base.extend({
  context: async ({ }, use) => {
    const pathToExtension = path.join(__dirname, '../resources/phantom');
    const userDataDir = path.join(__dirname, '../tests/chrome-data');
    const context = await chromium.launchPersistentContext(userDataDir, {
      headless: false,
      args: [
        `--disable-extensions-except=${pathToExtension}`,
        `--load-extension=${pathToExtension}`,
      ],
    });
    await use(context);
    await context.close();
  },
  extensionId: async ({ context }, use) => {
    /*
    // for manifest v2:
    let [background] = context.backgroundPages()
    if (!background)
      background = await context.waitForEvent('backgroundpage')
    */

    // for manifest v3:
    let [background] = context.serviceWorkers();
    if (!background)
      background = await context.waitForEvent('serviceworker');

    const extensionId = background.url().split('/')[2];
    await use(extensionId);
  },
});

export const expect = test.expect;

// Also export for CommonJS compatibility
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { test, expect };
}


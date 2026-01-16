const { defineConfig, devices } = require('@playwright/test');

/**
 * Base configuration for tests
 */
const baseConfig = {
  // API endpoints
  BASE_URL: process.env.BASE_URL || 'https://app.lfg.land/',
  // Authentication
  PHANTOM_NAME: process.env.PHANTOM_NAME || '',
  PRIVATE_KEY: process.env.PRIVATE_KEY || '',
  PHANTOM_PASS: process.env.PHANTOM_PASS || '',
  // Test timeouts
  DEFAULT_TIMEOUT: 60000,
  EXPECT_TIMEOUT: 30000,
  // Viewport
  VIEWPORT: { width: 1280, height: 720 },
  // Browser settings
  HEADLESS: false,
  CHANNEL: 'chrome',
};

module.exports = Object.assign(
  defineConfig({
    use: {
      baseURL: baseConfig.BASE_URL,
      viewport: baseConfig.VIEWPORT,
      headless: baseConfig.HEADLESS,
      channel: baseConfig.CHANNEL,
      timeout: baseConfig.DEFAULT_TIMEOUT,
      expect: { timeout: baseConfig.EXPECT_TIMEOUT },
    },
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  }),
  { baseConfig }
);

import { defineConfig } from '@playwright/test';
import baseConfig from './playwright-test-kit/configs/playwright.base.config';

/**
 * Playwright Test Kit Demo Configuration
 *
 * サブモジュールのplaywright-test-kitから設定を継承
 */
export default defineConfig({
  ...baseConfig,

  // デモサイト固有の設定
  use: {
    ...baseConfig.use,
    // Docker環境ではdemo-site:5175、ローカルではlocalhost:5175
    baseURL: process.env.CI ? 'http://demo-site:5175' : 'http://localhost:5175',
  },

  // 開発サーバー設定
  webServer: process.env.CI ? undefined : {
    command: 'npm run dev',
    url: 'http://localhost:5175',
    reuseExistingServer: true,
  },
});

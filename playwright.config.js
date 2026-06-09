// playwright.config.js
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    viewport: null, // ✅ maximizes browser
    launchOptions: {args: ['--start-maximized'], },
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: false,
    trace:'retain-on-failure',
    //retries:1
  },
  //
  reporter: 'html',

 testDir: './src'



});


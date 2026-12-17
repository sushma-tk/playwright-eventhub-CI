// @ts-check
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',
  timeout : 100 * 1000,
  expect : {timeout : 70 * 1000,},
  
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : 2,
  forbidOnly: !!process.env.CI,   
  reporter: [['list'], ['html']],

  use: {
    baseURL: 'https://eventhub.rahulshettyacademy.com',
    headless: true,
    screenshot: 'only-on-failure',
    trace: process.env.CI ? 'off' : 'retain-on-failure',
  },

  projects: [
    // Computer browsers
    { name: 'Chrome', use: { ...devices['Desktop Chrome'] } },
    { name: 'Firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'Safari', use: { ...devices['Desktop Safari'] } },

    // Phones
    { name: 'Samsung', use: { ...devices['Galaxy S24'] } },
    { name: 'iPhone', use: { ...devices['iPhone 15'] } },
  ],

});


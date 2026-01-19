import { createBaseTest, type BaseTestFixtures } from '@gu-corp/playwright-cucumber-boilerplate/src/fixtures/baseFixtures';
import { chromium, type BrowserContext } from '@playwright/test';
import { config } from 'dotenv';

config();

export type TestFixtures = BaseTestFixtures;

export const test = createBaseTest<{}>().extend<{
  context: BrowserContext;
}>({
  context: async ({ }, use, testInfo) => {
    const context = await chromium.launchPersistentContext('', {
      channel: 'chromium',
      headless: process.env.ENABLE_HEADLESS_MODE === 'false' ? false : true,
    });
    await use(context);
    await context.close();
  },
});
export const expect = test.expect;
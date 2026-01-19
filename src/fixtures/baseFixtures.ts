import { test as base } from 'playwright-bdd';
import { chromium, type BrowserContext, type Page } from '@playwright/test';

export type BaseTestFixtures = {
  context: BrowserContext;
  page: Page;
};

const defaultFixtures = {
  context: async ({}, use: (context: BrowserContext) => Promise<void>) => {
    const context = await chromium.launchPersistentContext('', {
      headless: false,
    });
    await use(context);
    await context.close();
  },
  page: async (
    { context, page }: { context: BrowserContext; page: Page },
    use: (page: Page) => Promise<void>
  ) => {
    const getLastPage = (): Page => {
      const pages = context.pages().filter(p => {
        try {
          return !p.isClosed();
        } catch {
          return false;
        }
      });

      return pages[pages.length - 1];
    };

    let initialLastPage = getLastPage();

    const lastPageProxy = new Proxy(initialLastPage, {
      get(target, prop) {
        const currentLastPage = getLastPage();
        const value = currentLastPage[prop as keyof Page];
        return typeof value === 'function' ? value.bind(currentLastPage) : value;
      },
    });

    await use(lastPageProxy as Page);
  },
};


export function createBaseTest<UserFixtures extends Record<string, any> = {}>() {
  return base.extend<BaseTestFixtures & UserFixtures>(defaultFixtures as any);
}

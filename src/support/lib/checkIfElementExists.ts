import type { Locator } from '@playwright/test';

// Cache for the playwright-test module to avoid reloading it
let playwrightTestModule: typeof import('@playwright/test') | null = null;

/**
 * Get the @playwright/test module from the consuming app's node_modules
 * Since @playwright/test is only in peerDependencies (not devDependencies),
 * Node.js module resolution will find it in the consuming app's node_modules
 */
async function getPlaywrightTest(): Promise<typeof import('@playwright/test')> {
  if (playwrightTestModule) {
    return playwrightTestModule;
  }

  // Use dynamic import - Node.js will resolve @playwright/test from the consuming app
  // because it's not in this package's node_modules (removed from devDependencies)
  playwrightTestModule = await import('@playwright/test');
  return playwrightTestModule;
}

/**
 * Check if the given element exists in the DOM one or more times
 * @param  {Locator}   locator   Playwright locator for the element
 * @param  {boolean}   falseCase Check if the element (does not) exists
 * @param  {number}    exactly   Check if the element exists exactly this number
 *                               of times
 */
export default async function checkIfElementExists(
    locator: Locator,
    falseCase?: boolean,
    exactly?: string | number
): Promise<void> {
    // Use dynamic import to resolve from the consuming app's node_modules
    // Since @playwright/test is only in peerDependencies, it will resolve to the app's version
    const { expect } = await getPlaywrightTest();

    /**
     * The number of elements found in the DOM
     * @type {number}
     */
    const nrOfElements = await locator.count();

    if (falseCase === true) {
        expect(nrOfElements, `Element should not exist on the page`).toBe(0);
    } else if (exactly) {
        expect(nrOfElements, `Element should exist exactly ${exactly} time(s)`).toBe(+exactly);
    } else {
        expect(nrOfElements, `Element should exist on the page`).toBeGreaterThanOrEqual(1);
    }
}

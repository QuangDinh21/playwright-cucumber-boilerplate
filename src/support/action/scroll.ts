import type { Locator } from '@playwright/test';

/**
 * Scroll the page to the given element
 * @param  {Locator}  locator Playwright locator for the element
 */
export default async function scroll(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
}

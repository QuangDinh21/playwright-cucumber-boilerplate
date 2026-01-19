import type { Page, Locator } from '@playwright/test';

/**
 * Perform a key press
 * @param  {Page}           page Playwright page object
 * @param  {string | string[]} key  The key(s) to press
 * @param  {Locator}        locator Optional locator to press key on specific element
 */
export default async function pressButton(
    page: Page,
    key: string | string[],
    locator?: Locator
): Promise<void> {
    const keys = Array.isArray(key) ? key : [key];

    // If locator is provided, focus the element first, then press key
    if (locator) {
        // Focus the element explicitly
        await locator.focus();
        // Press keys on the page (element should be focused)
        for (const k of keys) {
            await page.keyboard.press(k);
        }
    } else {
        // Otherwise, press key on the page
        for (const k of keys) {
            await page.keyboard.press(k);
        }
    }
}


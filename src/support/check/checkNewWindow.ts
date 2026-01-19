import type { BrowserContext } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if a new window or tab is opened
 * @param  {never}          obsolete  The type of opened object (window or tab) - obsolete
 * @param  {boolean}        falseCase Whether to check if a new window/tab was opened
 *                                  or not
 * @param  {BrowserContext} context   Playwright browser context
 */
export default async function checkNewWindow(
    obsolete: never,
    falseCase: boolean,
    context: BrowserContext
): Promise<void> {
    /**
     * The handles of all open windows/tabs
     */
    const pages = context.pages();

    if (falseCase) {
        expect(pages.length, 'A new window should not have been opened').toBe(1);
    } else {
        expect(pages.length, 'A new window has been opened').not.toBe(1);
    }
}

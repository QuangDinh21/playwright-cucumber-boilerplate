import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if the given string is in the URL path
 * @param  {Page}     page           Playwright page object
 * @param  {boolean}  falseCase      Whether to check if the given string is in
 *                                  the URL path or not
 * @param  {string}   expectedUrlPart The string to check for
 */
export default async function checkInURLPath(
    page: Page,
    falseCase: boolean,
    expectedUrlPart: string
): Promise<void> {
    /**
     * The URL of the current browser window
     * @type {string}
     */
    const currentUrl = page.url();

    if (falseCase) {
        expect(currentUrl, `Expected URL "${currentUrl}" not to contain "${expectedUrlPart}"`).not.toContain(
            expectedUrlPart
        );
    } else {
        expect(currentUrl, `Expected URL "${currentUrl}" to contain "${expectedUrlPart}"`).toContain(
            expectedUrlPart
        );
    }
}

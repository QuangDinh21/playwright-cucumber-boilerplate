import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check the URL of the given browser window
 * @param  {Page}     page         Playwright page object
 * @param  {boolean}  falseCase   Whether to check if the URL matches the
 *                               expected value or not
 * @param  {string}   expectedUrl The expected URL to check against
 */
export default async function checkURL(
    page: Page,
    falseCase: boolean,
    expectedUrl: string
): Promise<void> {
    /**
     * The current browser window's URL
     * @type {string}
     */
    const currentUrl = page.url();

    if (falseCase) {
        expect(currentUrl, `Expected URL not to be "${currentUrl}"`).not.toEqual(expectedUrl);
    } else {
        expect(currentUrl, `Expected URL to be "${expectedUrl}" but found "${currentUrl}"`).toEqual(expectedUrl);
    }
}

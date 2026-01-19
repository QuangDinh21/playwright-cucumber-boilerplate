import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if the current URL path matches the given path
 * @param  {Page}     page          Playwright page object
 * @param  {boolean}  falseCase    Whether to check if the path matches the
 *                                expected value or not
 * @param  {string}   expectedPath The expected path to match against
 */
export default async function checkURLPath(
    page: Page,
    falseCase: boolean,
    expectedPath: string
): Promise<void> {
    /**
     * The URL of the current browser window
     * @type {string}
     */
    const currentUrl = page.url();

    /**
     * Extract the path from the URL
     */
    const urlObj = new URL(currentUrl);
    const currentPath = urlObj.pathname;

    if (falseCase) {
        expect(currentPath, `Expected path not to be "${currentPath}"`).not.toEqual(expectedPath);
    } else {
        expect(currentPath, `Expected path to be "${expectedPath}" but found "${currentPath}"`).toEqual(expectedPath);
    }
}

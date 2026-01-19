import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check the title of the current browser window
 * @param  {Page}     page          Playwright page object
 * @param  {boolean}  falseCase     Whether to check if the title matches the
 *                                 expected value or not
 * @param  {string}   expectedTitle The expected title
 */
export default async function checkTitle(
    page: Page,
    falseCase: boolean,
    expectedTitle: string
): Promise<void> {
    /**
     * The title of the current browser window
     * @type {string}
     */
    const title = await page.title();

    if (falseCase) {
        expect(title, `Expected title not to be "${expectedTitle}"`).not.toEqual(expectedTitle);
    } else {
        expect(title, `Expected title to be "${expectedTitle}" but found "${title}"`).toEqual(expectedTitle);
    }
}

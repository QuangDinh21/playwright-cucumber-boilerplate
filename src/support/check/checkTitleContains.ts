import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check the title of the current browser window contains expected text/title
 * @param  {Page}     page          Playwright page object
 * @param  {boolean}  falseCase     Whether to check if the title contains the
 *                                 expected value or not
 * @param  {string}   expectedTitle The expected title
 */
export default async function checkTitleContains(
    page: Page,
    falseCase: boolean,
    expectedTitle: string
): Promise<void> {
    /**
     * The actual title of the current browser window
     * @type {string}
     */
    const title = await page.title();

    if (falseCase) {
        expect(title, `Expected title not to contain "${expectedTitle}"`).not.toContain(expectedTitle);
    } else {
        expect(title, `Expected title to contain "${expectedTitle}" but found "${title}"`).toContain(expectedTitle);
    }
}

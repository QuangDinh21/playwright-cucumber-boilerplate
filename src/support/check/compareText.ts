import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Compare the contents of two elements with each other
 * @param  {Locator}  locator1  Playwright locator for the first element
 * @param  {boolean}  falseCase Whether to check if the contents of both
 *                             elements match or not
 * @param  {Locator}  locator2  Playwright locator for the second element
 */
export default async function compareText(
    locator1: Locator,
    falseCase: boolean,
    locator2: Locator
): Promise<void> {
    /**
     * The text of the first element
     * @type {string}
     */
    const text1 = (await locator1.textContent()) || '';

    /**
     * The text of the second element
     * @type {string}
     */
    const text2 = (await locator2.textContent()) || '';

    if (falseCase) {
        expect(text1, `Expected text not to be "${text1}"`).not.toEqual(text2);
    } else {
        expect(text1, `Expected text to be "${text1}" but found "${text2}"`).toEqual(text2);
    }
}

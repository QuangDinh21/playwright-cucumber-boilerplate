import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if the given element has the focus
 * @param  {Locator}  locator   Playwright locator for the element
 * @param  {boolean}  falseCase Whether to check if the given element has focus
 *                             or not
 */
export default async function checkFocus(
    locator: Locator,
    falseCase: boolean
): Promise<void> {
    /**
     * Check if the element is focused by evaluating JavaScript
     */
    const hasFocus = await locator.evaluate((el) => document.activeElement === el);

    if (falseCase) {
        expect(hasFocus, 'Expected element to not be focused, but it is').not.toBe(true);
    } else {
        expect(hasFocus, 'Expected element to be focused, but it is not').toBe(true);
    }
}

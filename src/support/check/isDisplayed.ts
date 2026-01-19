import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if the given element is (not) visible
 * @param  {Locator}  locator   Playwright locator for the element
 * @param  {boolean}  falseCase Check for a visible or a hidden element
 */
export default async function isDisplayed(
    locator: Locator,
    falseCase: boolean
): Promise<void> {
    /**
     * Visible state of the given element
     * @type {boolean}
     */
    const isVisible = await locator.isVisible();

    if (falseCase) {
        expect(isVisible, `Expected element not to be displayed`).not.toEqual(true);
    } else {
        expect(isVisible, `Expected element to be displayed`).toEqual(true);
    }
}

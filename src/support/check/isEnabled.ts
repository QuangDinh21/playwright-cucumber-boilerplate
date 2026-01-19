import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if the given selector is enabled
 * @param  {Locator}  locator   Playwright locator for the element
 * @param  {boolean}  falseCase Whether to check if the given selector
 *                             is enabled or not
 */
export default async function isEnabled(
    locator: Locator,
    falseCase: boolean
): Promise<void> {
    /**
     * The enabled state of the given selector
     * @type {boolean}
     */
    const isElementEnabled = await locator.isEnabled();

    if (falseCase) {
        expect(isElementEnabled, `Expected element not to be enabled`).not.toEqual(true);
    } else {
        expect(isElementEnabled, `Expected element to be enabled`).toEqual(true);
    }
}

import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if the given element is visible inside the current viewport
 * @param  {Locator}  locator   Playwright locator for the element
 * @param  {boolean}  falseCase Whether to check if the element is visible
 *                             within the current viewport or not
 */
export default async function checkWithinViewport(
    locator: Locator,
    falseCase: boolean
): Promise<void> {
    /**
     * Check if the element is visible and within the viewport
     */
    const isInViewport = await locator.evaluate((el) => {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    });

    if (falseCase) {
        expect(isInViewport, `Expected element to be outside the viewport`).not.toEqual(true);
    } else {
        expect(isInViewport, `Expected element to be inside the viewport`).toEqual(true);
    }
}

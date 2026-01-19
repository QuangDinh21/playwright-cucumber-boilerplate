import type { Locator } from '@playwright/test';

/**
 * Wait for the given element to become visible
 * @param  {Locator}  locator   Playwright locator for the element
 * @param  {unknown}  falseCase Whether or not to expect a visible or hidden state
 *
 * @todo  merge with waitFor
 */
export default async function waitForDisplayed(
    locator: Locator,
    falseCase: unknown
): Promise<void> {
    /**
     * Maximum number of milliseconds to wait for
     * @type {number}
     */
    const ms = 10000;

    await locator.waitFor({
        state: Boolean(falseCase) ? 'hidden' : 'visible',
        timeout: ms,
    });
}

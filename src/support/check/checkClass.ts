import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if the given element has the given class
 * @param  {Locator}   locator           Playwright locator for the element
 * @param  {string}    falseCase         Whether to check for the class to exist
 *                                      or not ('has', 'does not have')
 * @param  {string}    expectedClassName The class name to check
 */
export default async function checkClass(
    locator: Locator,
    falseCase: string,
    expectedClassName: string
): Promise<void> {
    /**
     * Get the className attribute from the element
     */
    const className = await locator.getAttribute('class');

    if (typeof className === 'undefined' || className === null) {
        throw new Error(`Element didn't have a class name`);
    }

    /**
     * List of all the classes of the element
     * Split the className string and filter out empty strings
     */
    const classesList = className.split(' ').filter(cls => cls.trim() !== '');

    if (falseCase === 'does not have') {
        expect(classesList, `Element should not have the class "${expectedClassName}"`).not.toContain(
            expectedClassName
        );
    } else {
        expect(classesList, `Element should have the class "${expectedClassName}"`).toContain(
            expectedClassName
        );
    }
}

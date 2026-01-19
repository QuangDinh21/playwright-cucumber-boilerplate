import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check the selected state of the given element
 * @param  {Locator}  locator   Playwright locator for the element
 * @param  {boolean}  falseCase Whether to check if the element is selected or
 *                             not
 */
export default async function checkSelected(
    locator: Locator,
    falseCase: boolean
): Promise<void> {
    /**
     * The selected state
     * @type {boolean}
     */
    const isSelected = await locator.isChecked();

    if (falseCase) {
        expect(isSelected, 'Element should not be selected').not.toEqual(true);
    } else {
        expect(isSelected, 'Element should be selected').toEqual(true);
    }
}

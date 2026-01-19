import type { Locator } from '@playwright/test';
import checkIfElementExists from '../lib/checkIfElementExists.js';

/**
 * Check if the given element exists
 * @param  {string}   isExisting Whether the element should be existing or not
 *                              (an or no)
 * @param  {Locator}  locator    Playwright locator for the element
 */
export default async function checkElementExists(
    isExisting: string,
    locator: Locator
): Promise<void> {
    /**
     * Falsecase assertion
     * @type {boolean}
     */
    let falseCase = true;

    if (isExisting === 'an') {
        falseCase = false;
    }

    await checkIfElementExists(locator, falseCase);
}

import type { Locator } from '@playwright/test';
import checkIfElementExists from '../lib/checkIfElementExists.js';

/**
 * Focus on the given element
 * @param  {Locator}  locator Playwright locator for the element
 */
export default async function focusElement(
    locator: Locator
): Promise<void> {
    await checkIfElementExists(locator, false, 1);
    await locator.focus();
}

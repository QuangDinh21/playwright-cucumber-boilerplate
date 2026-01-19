import type { Locator } from '@playwright/test';
import checkContainsAnyText from './checkContainsAnyText.js';

/**
 * Check if the given element is empty
 * @param  {'button' | 'element'} elementType Element type
 * @param  {Locator}               locator      Playwright locator for the element
 * @param  {' not'}                falseCase    Whether to check if element is empty or not
 */
export default async function checkIsEmpty(
    elementType: 'button' | 'element',
    locator: Locator,
    falseCase: ' not'
): Promise<void> {
    let newFalseCase = true;

    if (typeof falseCase === 'function') {
        newFalseCase = false;
    } else if (falseCase === ' not') {
        newFalseCase = false;
    }

    await checkContainsAnyText(elementType, locator, newFalseCase);
}

import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if the given element contains text
 * @param  {string}   elementType   Element type (element or button)
 * @param  {Locator}  locator       Playwright locator for the element
 * @param  {string}   falseCase     Whether to check if the content contains
 *                                  the given text or not (' not' means does not contain)
 * @param  {string}   expectedText  The text to check against
 */
export default async function checkContainsText(
    elementType: 'element' | 'button',
    locator: Locator,
    falseCase: ' not',
    expectedText: string
): Promise<void> {
    /**
     * Wait for the element to be visible
     */
    await locator.waitFor({ state: 'visible' });

    /**
     * The text content of the element
     * @type {string}
     */
    let text: string;

    // Determine whether to get value (for input fields) or text (for buttons/elements)
    if (['button', 'container'].includes(elementType)) {
        // For buttons and containers, always use textContent
        text = (await locator.textContent()) || '';
    } else {
        // For other elements, check if it's an input/textarea/select field
        const tagName = await locator.evaluate((el) => el.tagName.toLowerCase());
        if (['input', 'textarea', 'select'].includes(tagName)) {
            // For input fields, use inputValue() which works reliably for all input types
            try {
                text = await locator.inputValue();
            } catch {
                // Fallback to getAttribute if inputValue fails
                text = (await locator.getAttribute('value')) || '';
            }
        } else {
            // For other elements, get text content
            text = (await locator.textContent()) || '';
        }
    }

    /**
     * False case - whether to check that text does NOT contain the expected text
     * @type {boolean}
     */
    let boolFalseCase: boolean;

    /**
     * The expected text to check against
     * @type {string}
     */
    let stringExpectedText = expectedText;

    // Handle case where expectedText might be undefined
    if (typeof expectedText === 'undefined') {
        stringExpectedText = falseCase;
        boolFalseCase = false;
    } else {
        boolFalseCase = (falseCase === ' not');
    }

    if (boolFalseCase) {
        expect(text, `Element should not contain text "${stringExpectedText}", but found: "${text}"`).not.toContain(
            stringExpectedText
        );
    } else {
        expect(text, `Element should contain text "${stringExpectedText}", but found: "${text}"`).toContain(
            stringExpectedText
        );
    }
}

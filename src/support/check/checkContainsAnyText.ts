import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if the given element contains any text
 * @param  {string}   elementType   Element type (element or button)
 * @param  {Locator}  locator       Playwright locator for the element
 * @param  {unknown}  falseCase     Whether to check if the content contains
 *                                  text or not (if undefined, checks for text existence)
 */
export default async function checkContainsAnyText(
    elementType: 'element' | 'button',
    locator: Locator,
    falseCase?: unknown
): Promise<void> {
    /**
     * The text content of the element
     * @type {string}
     */
    let text: string;

    // Determine whether to get value (for input fields) or text (for buttons/elements)
    if (elementType === 'button') {
        // For buttons, always use textContent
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
     * False case - whether to check for empty text or non-empty text
     * @type {boolean}
     */
    let boolFalseCase: boolean;

    if (typeof falseCase === 'undefined') {
        boolFalseCase = false; // Default: check that text exists (is not empty)
    } else {
        boolFalseCase = Boolean(falseCase);
    }

    if (boolFalseCase) {
        expect(text, `Element should not contain any text, but found: "${text}"`).toBe('');
    } else {
        expect(text, `Element should contain text, but was empty`).not.toBe('');
    }
}

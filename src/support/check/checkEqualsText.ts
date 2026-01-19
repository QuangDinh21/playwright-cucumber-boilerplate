import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if the given element's text is the same as the given text
 * @param  {string}   elementType   Element type (element or button)
 * @param  {Locator}  locator      Playwright locator for the element
 * @param  {boolean}  falseCase    Whether to check if the content equals the
 *                                given text or not
 * @param  {string}   expectedText The text to validate against
 */
export default async function checkEqualsText(
    elementType: 'element' | 'button',
    locator: Locator,
    falseCase: boolean,
    expectedText: string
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
     * The expected text to validate against
     * @type {string}
     */
    let parsedExpectedText = expectedText;

    /**
     * Whether to check if the content equals the given text or not
     * @type {boolean}
     */
    let boolFalseCase = !!falseCase;

    // Check for empty element
    if (typeof parsedExpectedText === 'function') {
        parsedExpectedText = '';
        boolFalseCase = !boolFalseCase;
    }

    if (parsedExpectedText === undefined && falseCase === undefined) {
        parsedExpectedText = '';
        boolFalseCase = true;
    }

    if (boolFalseCase) {
        expect(parsedExpectedText, `Expected text not to be "${text}"`).not.toBe(text);
    } else {
        expect(parsedExpectedText, `Expected text to be "${parsedExpectedText}" but found "${text}"`).toBe(text);
    }
}

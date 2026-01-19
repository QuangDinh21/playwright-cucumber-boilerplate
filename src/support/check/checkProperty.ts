import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check the given property of the given element
 * @param  {boolean}  isCSS         Whether to check for a CSS property or an
 *                                 attribute
 * @param  {string}   attrName      The name of the attribute to check
 * @param  {Locator}  locator       Playwright locator for the element
 * @param  {boolean}  falseCase     Whether to check if the value of the
 *                                 attribute matches or not
 * @param  {number | string} expectedValue The value to match against
 */
export default async function checkProperty(
    isCSS: boolean,
    attrName: string,
    locator: Locator,
    falseCase: boolean,
    expectedValue: number | string
): Promise<void> {
    /**
     * The actual attribute value
     * @type {string | number | null}
     */
    let attributeValue: string | number | null;

    if (isCSS) {
        // Get CSS property value
        const cssValue = await locator.evaluate((el, prop) => {
            return window.getComputedStyle(el).getPropertyValue(prop);
        }, attrName);
        attributeValue = cssValue.trim();
    } else {
        // Get HTML attribute value
        attributeValue = await locator.getAttribute(attrName);
    }

    /**
     * The label to identify the attribute by
     */
    const attrType = isCSS ? 'CSS attribute' : 'Attribute';

    // Parse expected value if it's a number
    let parsedExpectedValue: string | number = expectedValue;
    if (typeof expectedValue === 'string' && !isNaN(parseFloat(expectedValue))) {
        parsedExpectedValue = parseFloat(expectedValue);
    }

    // Handle special cases for color and font-weight
    if (attrName.match(/(color|font-weight)/) && typeof attributeValue === 'string') {
        // CSS values might need normalization, but Playwright returns strings directly
        // So we keep it as is
    }

    if (falseCase) {
        expect(attributeValue, `${attrType}: ${attrName} of element should not contain "${parsedExpectedValue}"`).not.toEqual(
            parsedExpectedValue
        );
    } else {
        expect(attributeValue, `${attrType}: ${attrName} of element should contain "${parsedExpectedValue}", but found "${attributeValue}"`).toEqual(
            parsedExpectedValue
        );
    }
}

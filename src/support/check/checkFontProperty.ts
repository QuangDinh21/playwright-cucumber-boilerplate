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
 * @param  {string}   expectedValue The value to match against
 */
export default async function checkFontProperty(
    isCSS: boolean,
    attrName: string,
    locator: Locator,
    falseCase: boolean,
    expectedValue: string
): Promise<void> {
    /**
     * The actual attribute value
     * @type {string | null}
     */
    let attributeValue: string | null;

    if (isCSS) {
        // Get CSS property value
        attributeValue = await locator.evaluate((el, prop) => {
            return window.getComputedStyle(el).getPropertyValue(prop);
        }, attrName);
    } else {
        // Get HTML attribute value
        attributeValue = await locator.getAttribute(attrName);
    }

    /**
     * The label to identify the attribute by
     */
    const attrType = isCSS ? 'CSS attribute' : 'Attribute';

    // Normalize the value (trim whitespace)
    if (attributeValue) {
        attributeValue = attributeValue.trim();
    }

    if (falseCase) {
        expect(attributeValue, `${attrType}: ${attrName} of element should not contain "${expectedValue}"`).not.toBe(
            expectedValue
        );
    } else {
        expect(attributeValue, `${attrType}: ${attrName} of element should contain "${expectedValue}", but found "${attributeValue}"`).toBe(
            expectedValue
        );
    }
}

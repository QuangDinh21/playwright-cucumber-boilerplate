import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check the offset of the given element
 * @param  {Locator}  locator          Playwright locator for the element
 * @param  {boolean}  falseCase       Whether to check if the offset matches
 *                                   or not
 * @param  {string}   expectedPosition The position to check against
 * @param  {'x' | 'y'} axis           The axis to check on (x or y)
 */
export default async function checkOffset(
    locator: Locator,
    falseCase: boolean,
    expectedPosition: string,
    axis: 'x' | 'y'
): Promise<void> {
    /**
     * Get the bounding box (position and size) of the element
     */
    const boundingBox = await locator.boundingBox();

    if (!boundingBox) {
        throw new Error('Element is not visible or does not exist');
    }

    /**
     * Get the location of the element on the given axis
     */
    const location = axis === 'x' ? boundingBox.x : boundingBox.y;

    /**
     * Parsed expected position
     * @type {number}
     */
    const intExpectedPosition = parseFloat(expectedPosition);

    if (falseCase) {
        expect(location, `Element should not be positioned at ${intExpectedPosition}px on the ${axis} axis`).not.toEqual(
            intExpectedPosition
        );
    } else {
        expect(location, `Element should be positioned at ${intExpectedPosition}px on the ${axis} axis, but was found at ${location}px`).toEqual(
            intExpectedPosition
        );
    }
}

import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check the dimensions of the given element
 * @param  {Locator}   locator         Playwright locator for the element
 * @param  {boolean}   falseCase       Whether to check if the dimensions match or
 *                                    not
 * @param  {string}    expectedSize    Expected size
 * @param  {'broad' | 'tall'} dimension Dimension to check (broad or tall)
 */
export default async function checkDimension(
    locator: Locator,
    falseCase: boolean,
    expectedSize: string,
    dimension: 'broad' | 'tall'
): Promise<void> {
    /**
     * Get the bounding box (size and position) of the element
     */
    const boundingBox = await locator.boundingBox();

    if (!boundingBox) {
        throw new Error('Element is not visible or does not exist');
    }

    /**
     * Parsed size to check for
     * @type {number}
     */
    const intExpectedSize = parseInt(expectedSize, 10);

    /**
     * The size property to check against
     * @type {number}
     */
    let originalSize = boundingBox.height;

    /**
     * The label of the checked property
     * @type {string}
     */
    let label = 'height';

    if (dimension === 'broad') {
        originalSize = boundingBox.width;
        label = 'width';
    }

    if (falseCase) {
        expect(originalSize, `Element should not have a ${label} of ${intExpectedSize}px`).not.toBe(
            intExpectedSize
        );
    } else {
        expect(originalSize, `Element should have a ${label} of ${intExpectedSize}px, but is ${originalSize}px`).toBe(
            intExpectedSize
        );
    }
}

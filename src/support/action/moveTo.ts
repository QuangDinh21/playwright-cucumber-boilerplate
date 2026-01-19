import type { Locator } from '@playwright/test';

/**
 * Move to the given selector with an optional offset on a X and Y position
 * @param  {Locator}  locator Playwright locator for the element
 * @param  {string}   x       X coordinate to move to (offset)
 * @param  {string}   y       Y coordinate to move to (offset)
 */
export default async function moveTo(
    locator: Locator,
    x: string,
    y: string
): Promise<void> {
    /**
     * X coordinate offset
     * @type {number | undefined}
     */
    const intX = x ? parseInt(x, 10) : undefined;

    /**
     * Y coordinate offset
     * @type {number | undefined}
     */
    const intY = y ? parseInt(y, 10) : undefined;

    await locator.hover({
        position: intX !== undefined && intY !== undefined ? { x: intX, y: intY } : undefined,
    });
}

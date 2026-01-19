import type { Locator } from '@playwright/test';

/**
 * Drag an element to a given destination
 * @param  {Locator}  source      Playwright locator for the source element
 * @param  {Locator}  destination Playwright locator for the destination element
 */
export default async function dragElement(
    source: Locator,
    destination: Locator
): Promise<void> {
    await source.dragTo(destination);
}

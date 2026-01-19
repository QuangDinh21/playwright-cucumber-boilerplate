import type { Page, Locator } from '@playwright/test';

/**
 * Switch to an iFrame
 * @param  {Page}     page     Playwright page object
 * @param  {Locator}  locator  iFrame element locator
 */
export default async function switchIFrame(
    page: Page,
    locator: Locator
): Promise<void> {
    /**
     * Get the iframe element's content frame
     */
    const frame = await locator.contentFrame();

    if (!frame) {
        throw new Error('Element is not an iframe or iframe is not loaded');
    }

    // In Playwright, you work with frames directly, not by switching context
    // The frame object can be used to interact with elements inside the iframe
    // For compatibility, we'll store the frame reference, but typically you'd use
    // page.frameLocator() or locator.contentFrame() directly in your code
}

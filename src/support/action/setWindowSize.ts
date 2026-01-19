import type { Page } from '@playwright/test';

/**
 * Resize the browser window
 * @param  {Page}     page         Playwright page object
 * @param  {string}   screenWidth  The width of the window to resize to
 * @param  {string}   screenHeight The height of the window to resize to
 */
export default async function setWindowSize(
    page: Page,
    screenWidth: string,
    screenHeight: string
): Promise<void> {
    await page.setViewportSize({
        width: parseInt(screenWidth, 10),
        height: parseInt(screenHeight, 10),
    });
}

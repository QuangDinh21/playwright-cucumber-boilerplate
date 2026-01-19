import type { BrowserContext, Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if the given URL was opened in a new window
 * @param  {BrowserContext} context     Playwright browser context
 * @param  {string}         expectedUrl The URL to check for
 * @param  {never}          obsolete    Obsolete parameter (kept for compatibility)
 */
export default async function checkIsOpenedInNewWindow(
    context: BrowserContext,
    expectedUrl: string,
    obsolete: never
): Promise<void> {
    /**
     * All the current pages/windows
     */
    const pages = context.pages();

    expect(pages.length, 'A popup was not opened').not.toBe(1);

    /**
     * The last opened page/window
     */
    const lastPage = pages[pages.length - 1];

    // Focus on the last opened page
    await lastPage.bringToFront();

    /**
     * Get the URL of the current browser window
     * @type {string}
     */
    const windowUrl = lastPage.url();

    expect(windowUrl, `The popup has an incorrect URL. Expected to contain "${expectedUrl}" but got "${windowUrl}"`).toContain(
        expectedUrl
    );

    await lastPage.close();
}

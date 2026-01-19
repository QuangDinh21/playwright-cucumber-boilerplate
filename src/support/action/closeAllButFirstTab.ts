import type { BrowserContext } from '@playwright/test';

/**
 * Close all but the first tab
 * @param  {never}          obsolete Type of object to close (window or tab) - obsolete
 * @param  {BrowserContext} context  Playwright browser context
 */
export default async function closeAllButFirstTab(
    obsolete: never,
    context: BrowserContext
): Promise<void> {
    /**
     * Get all the pages/tabs
     */
    const pages = context.pages();

    // Close all tabs but the first one (in reverse order to avoid index issues)
    for (let i = pages.length - 1; i > 0; i--) {
        await pages[i].close();
    }
}

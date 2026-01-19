import type { Locator, Page } from '@playwright/test';

/**
 * Set the text of the current prompt
 * @param  {Page}     page      Playwright page object
 * @param  {string}   modalText The text to set to the prompt
 */
export default async function setPromptText(
    page: Page,
    modalText: string,
    openPromptLocator: Locator
): Promise<void> {
    /**
     * Set up dialog handler to accept with text
     */
    await Promise.all([
        page.waitForEvent('dialog').then(d => d.accept(modalText)),
        openPromptLocator.click(),
    ]);
}

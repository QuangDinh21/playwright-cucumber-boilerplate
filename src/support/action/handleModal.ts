import type { Locator, Page } from '@playwright/test';

/**
 * Handle a modal/dialog
 * @param  {Page}     page      Playwright page object
 * @param  {'accept' | 'dismiss'} action    Action to perform on the modal (accept, dismiss)
 * @param  {'alertbox' | 'confirmbox' | 'prompt'} modalType Type of modal (alertbox, confirmbox, prompt)
 */
export default async function handleModal(
    page: Page,
    action: 'accept' | 'dismiss',
    modalType: 'alertbox' | 'confirmbox' | 'prompt',
    openModalLocator: Locator
): Promise<void> {
    /**
     * Set up dialog handler before the dialog appears
     */
    if(modalType === 'alertbox') {
        await Promise.all([
            page.waitForEvent("dialog").then(d => d.accept()),
            openModalLocator.click(),
        ]);
    } else if (modalType === 'confirmbox') {
        if(action === 'accept') {
            await Promise.all([
                page.waitForEvent("dialog").then(d => d.accept()),
                openModalLocator.click(),
            ]);
        } else {
            await Promise.all([
                page.waitForEvent("dialog").then(d => d.dismiss()),
                openModalLocator.click(),
            ]);
        }
    } else {
        if(action === 'dismiss') {
            await Promise.all([
                page.waitForEvent("dialog").then(d => d.dismiss()),
                openModalLocator.click(),
            ]);
        }
    }
}

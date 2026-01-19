import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if a modal was opened
 * @param  {Page}     page       Playwright page object
 * @param  {string}   modalType  The type of modal that is expected (alertbox,
 *                              confirmbox or prompt)
 * @param  {string}   falseState Whether to check if the modal was opened or not
 */
export default async function checkModal(
    page: Page,
    modalType: 'alertbox' | 'confirmbox' | 'prompt',
    falseState: string
): Promise<void> {
    /**
     * Set up a dialog listener to capture modal text
     */
    let promptText = '';
    let dialogHandled = false;

    const dialogHandler = (dialog: { message: () => string }) => {
        promptText = dialog.message();
        dialogHandled = true;
    };

    page.on('dialog', dialogHandler);

    // Wait a bit to see if a dialog appears
    await page.waitForTimeout(100);

    if (falseState) {
        expect(dialogHandled, `A ${modalType} was opened when it shouldn't`).toBe(false);
    } else {
        expect(dialogHandled, `A ${modalType} was not opened when it should have been`).toBe(true);
    }

    page.off('dialog', dialogHandler);
}

import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check the text of a modal
 * @param  {Page}     page         Playwright page object
 * @param  {string}   modalType    The type of modal that is expected
 *                                (alertbox, confirmbox or prompt)
 * @param  {string}   falseState   Whether to check if the text matches or not
 * @param  {string}   expectedText The text to check against
 */
export default async function checkModalText(
    page: Page,
    modalType: 'alertbox' | 'confirmbox' | 'prompt',
    falseState: string,
    expectedText: string
): Promise<void> {
    /**
     * Set up a dialog listener to capture modal text
     */
    let dialogText = '';
    let dialogHandled = false;

    const dialogHandler = (dialog: { message: () => string }) => {
        dialogText = dialog.message();
        dialogHandled = true;
    };

    page.on('dialog', dialogHandler);

    // Wait a bit to see if a dialog appears
    await page.waitForTimeout(100);

    if (!dialogHandled) {
        throw new Error(`A ${modalType} was not opened when it should have been opened`);
    }

    if (falseState) {
        expect(dialogText, `Expected the text of ${modalType} not to equal "${expectedText}"`).not.toEqual(
            expectedText
        );
    } else {
        expect(dialogText, `Expected the text of ${modalType} to equal "${expectedText}", instead found "${dialogText}"`).toEqual(
            expectedText
        );
    }

    page.off('dialog', dialogHandler);
}

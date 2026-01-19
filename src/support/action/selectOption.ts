import type { Locator } from '@playwright/test';

/**
 * Select an option of a select element
 * @param  {'name' | 'value' | 'text'} selectionType  Type of method to select by (name, value or text)
 * @param  {string}                     selectionValue Value to select by
 * @param  {Locator}                   locator        Playwright locator for the select element
 */
export default async function selectOption(
    selectionType: 'name' | 'value' | 'text',
    selectionValue: string,
    locator: Locator
): Promise<void> {
    switch (selectionType) {
        case 'name': {
            // Select by name attribute
            await locator.selectOption({ label: selectionValue });
            break;
        }

        case 'value': {
            // Select by value attribute
            await locator.selectOption({ value: selectionValue });
            break;
        }

        case 'text': {
            // Select by visible text
            await locator.selectOption({ label: selectionValue });
            break;
        }

        default: {
            throw new Error(`Unknown selection type "${selectionType}"`);
        }
    }
}

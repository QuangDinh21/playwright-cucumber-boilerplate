import type { Locator } from '@playwright/test';

/**
 * Select an option from a select element by its index
 * @param  {string}   index    The index of the option
 * @param  {never}    obsolete The ordinal indicator of the index (unused)
 * @param  {Locator}  locator  Playwright locator for the select element
 *
 * @todo  merge with selectOption
 */
export default async function selectOptionByIndex(
    index: string,
    obsolete: never,
    locator: Locator
): Promise<void> {
    /**
     * The index of the option to select
     * @type {number}
     */
    const optionIndex = parseInt(index, 10);

    await locator.selectOption({ index: optionIndex });
}

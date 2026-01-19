import type { BrowserContext } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check the content of a cookie against a given value
 * @param  {BrowserContext} context        Playwright browser context
 * @param  {string}         name           The name of the cookie
 * @param  {boolean}        falseCase      Whether or not to check if the value matches
 *                                         or not (true = should NOT match)
 * @param  {string}         expectedValue The value to check against
 */
export default async function checkCookieContent(
    context: BrowserContext,
    name: string,
    falseCase: boolean,
    expectedValue: string
): Promise<void> {
    /**
     * Get all cookies from the browser context
     */
    const cookies = await context.cookies();

    /**
     * Find the cookie with the given name
     */
    const cookie = cookies.find(c => c.name === name);

    expect(cookie, `No cookie found with the name "${name}"`).toBeDefined();

    if (!cookie) {
        throw new Error(`Cookie "${name}" not found`);
    }

    if (falseCase) {
        expect(cookie.value, `Expected cookie "${name}" not to have value "${expectedValue}"`).not.toBe(
            expectedValue
        );
    } else {
        expect(cookie.value, `Expected cookie "${name}" to have value "${expectedValue}" but got "${cookie.value}"`).toBe(
            expectedValue
        );
    }
}

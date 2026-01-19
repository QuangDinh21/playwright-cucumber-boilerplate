import type { BrowserContext } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Check if a cookie with the given name exists
 * @param  {BrowserContext} context   Playwright browser context
 * @param  {string}          name      The name of the cookie
 * @param  {boolean}         falseCase Whether or not to check if the cookie exists or
 *                                    not (true = should NOT exist)
 */
export default async function checkCookieExists(
    context: BrowserContext,
    name: string,
    falseCase: boolean
): Promise<void> {
    /**
     * Get all cookies from the browser context
     */
    const cookies = await context.cookies();

    /**
     * Find the cookie with the given name
     */
    const cookie = cookies.find(c => c.name === name);

    if (falseCase) {
        expect(cookie, `Expected cookie "${name}" not to exist but it does`).toBeUndefined();
    } else {
        expect(cookie, `Expected cookie "${name}" to exist but it does not`).toBeDefined();
    }
}

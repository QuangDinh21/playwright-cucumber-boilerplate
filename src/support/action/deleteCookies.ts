import type { BrowserContext } from '@playwright/test';

/**
 * Delete cookies
 * @param  {BrowserContext} context Playwright browser context
 * @param  {string | string[]} name The name(s) of the cookie(s) to delete (optional, deletes all if not provided)
 */
export default async function deleteCookies(
    context: BrowserContext,
    name?: string | string[]
): Promise<void> {
    if (name) {
        // Delete specific cookies
        const names = Array.isArray(name) ? name : [name];
        const cookies = await context.cookies();
        const cookiesToDelete = cookies.filter(c => names.includes(c.name));

        if (cookiesToDelete.length > 0) {
            await context.clearCookies();
            // Re-add cookies that shouldn't be deleted
            const cookiesToKeep = cookies.filter(c => !names.includes(c.name));
            if (cookiesToKeep.length > 0) {
                await context.addCookies(cookiesToKeep);
            }
        }
    } else {
        // Delete all cookies
        await context.clearCookies();
    }
}

import type { BrowserContext } from '@playwright/test';

/**
 * Set a given cookie to a given value. When the cookie does not exist it will
 * be created
 * @param  {BrowserContext} context      Playwright browser context
 * @param  {string}          cookieName   The name of the cookie
 * @param  {string}          cookieContent The value of the cookie
 */
export default async function setCookie(
    context: BrowserContext,
    cookieName: string,
    cookieContent: string
): Promise<void> {
    // Get current URL to set cookie for the correct domain
    const pages = context.pages();
    const currentUrl = pages.length > 0 ? pages[0].url() : 'http://localhost';
    const url = new URL(currentUrl);

    await context.addCookies([{
        name: cookieName,
        value: cookieContent,
        domain: url.hostname,
        path: '/',
    }]);
}

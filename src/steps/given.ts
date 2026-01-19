import type { BaseTestFixtures } from "../fixtures/baseFixtures.js";
import closeAllButFirstTab from "../support/action/closeAllButFirstTab.js";
import openWebsite from "../support/action/openWebsite.js";
import setWindowSize from "../support/action/setWindowSize.js";
import checkContainsAnyText from "../support/check/checkContainsAnyText.js";
import checkContainsText from "../support/check/checkContainsText.js";
import checkCookieContent from "../support/check/checkCookieContent.js";
import checkCookieExists from "../support/check/checkCookieExists.js";
import checkDimension from "../support/check/checkDimension.js";
import checkElementExists from "../support/check/checkElementExists.js";
import checkEqualsText from "../support/check/checkEqualsText.js";
import checkIsEmpty from "../support/check/checkIsEmpty.js";
import checkModal from "../support/check/checkModal.js";
import checkOffset from "../support/check/checkOffset.js";
import checkProperty from "../support/check/checkProperty.js";
import checkSelected from "../support/check/checkSelected.js";
import checkTitle from "../support/check/checkTitle.js";
import checkURL from "../support/check/checkURL.js";
import compareText from "../support/check/compareText.js";
import isDisplayed from "../support/check/isDisplayed.js";
import isEnabled from "../support/check/isEnabled.js";
import { getLocator } from "../support/lib/getLocator.js";


export function defineGivenSteps<TestFixtures extends BaseTestFixtures>(
  Given: (pattern: string, fn: (...args: any[]) => Promise<void>) => void
) {
  Given('I open the url {string}', async ({ page }: TestFixtures, url: string) => {
    await openWebsite(page, 'url', url);
  });

  Given('I open the site {string}', async ({ page }: TestFixtures, url: string) => {
    await openWebsite(page, 'site', url);
  });

  Given('the element {string} is displayed', async ({ page }: TestFixtures, selector: string) => {
    await isDisplayed(getLocator(page, selector, false), false);
  });

  Given('the element {string} is not displayed', async ({ page }: TestFixtures, selector: string) => {
    await isDisplayed(getLocator(page, selector, false), true);
  });

  Given('the element {string} is enabled', async ({ page }: TestFixtures, selector: string) => {
    await isEnabled(getLocator(page, selector, false), false);
  });

  Given('the element {string} is not enabled', async ({ page }: TestFixtures, selector: string) => {
    await isEnabled(getLocator(page, selector, false), true);
  });

  Given('the element {string} is selected', async ({ page }: TestFixtures, selector: string) => {
    await checkSelected(getLocator(page, selector, false), false);
  });

  Given('the element {string} is not selected', async ({ page }: TestFixtures, selector: string) => {
    await checkSelected(getLocator(page, selector, false), true);
  });

  Given('the checkbox {string} is checked', async ({ page }: TestFixtures, selector: string) => {
    await checkSelected(getLocator(page, selector, false), false);
  });

  Given('the checkbox {string} is not checked', async ({ page }: TestFixtures, selector: string) => {
    await checkSelected(getLocator(page, selector, false), true);
  });

  Given('there is an element {string} on the page', async ({ page }: TestFixtures, selector: string) => {
    await checkElementExists('an', getLocator(page, selector, false));
  });

  Given('there is no element {string} on the page', async ({ page }: TestFixtures, selector: string) => {
    await checkElementExists('no', getLocator(page, selector, false));
  });

  Given('the title is {string}', async ({ page }: TestFixtures, expectedTitle: string) => {
    await checkTitle(page, false, expectedTitle);
  });

  Given('the title is not {string}', async ({ page }: TestFixtures, expectedTitle: string) => {
    await checkTitle(page, true, expectedTitle);
  });

  Given('the element {string} contains the same text as element {string}', async ({ page }: TestFixtures, selector1: string, selector2: string) => {
    await compareText(getLocator(page, selector1, false), false, getLocator(page, selector2, false));
  });

  Given('the element {string} does not contain the same text as element {string}', async ({ page }: TestFixtures, selector1: string, selector2: string) => {
    await compareText(getLocator(page, selector1, false), true, getLocator(page, selector2, false));
  });

  Given('the element {string} matches the text {string}', async ({ page }: TestFixtures, selector: string, expectedText: string) => {
    await checkEqualsText('element', getLocator(page, selector, false), false, expectedText);
  });

  Given('the element {string} does not match the text {string}', async ({ page }: TestFixtures, selector: string, expectedText: string) => {
    await checkEqualsText('element', getLocator(page, selector, false), true, expectedText);
  });

  Given('the element {string} contains the text {string}', async ({ page }: TestFixtures, selector: string, expectedText: string) => {
    await checkContainsText('element', getLocator(page, selector, false), '' as ' not', expectedText);
  });

  Given('the element {string} does not contain the text {string}', async ({ page }: TestFixtures, selector: string, expectedText: string) => {
    await checkContainsText('element', getLocator(page, selector, false), ' not', expectedText);
  });

  Given('the element {string} contains any text', async ({ page }: TestFixtures, selector: string) => {
    await checkContainsAnyText('element', getLocator(page, selector, false), undefined);
  });

  Given('the element {string} does not contain any text', async ({ page }: TestFixtures, selector: string) => {
    await checkContainsAnyText('element', getLocator(page, selector, false), true);
  });

  Given('the element {string} is empty', async ({ page }: TestFixtures, selector: string) => {
    await checkIsEmpty('element', getLocator(page, selector, false), '' as ' not');
  });

  Given('the element {string} is not empty', async ({ page }: TestFixtures, selector: string) => {
    await checkIsEmpty('element', getLocator(page, selector, false), ' not');
  });

  Given('the page url is {string}', async ({ page }: TestFixtures, expectedUrl: string) => {
    await checkURL(page, false, expectedUrl);
  });

  Given('the page url is not {string}', async ({ page }: TestFixtures, expectedUrl: string) => {
    await checkURL(page, true, expectedUrl);
  });

  Given('the attribute {string} from element {string} is {string}', async ({ page }: TestFixtures, attrName: string, selector: string, expectedValue: string) => {
    await checkProperty(false, attrName, getLocator(page, selector, false), false, expectedValue);
  });

  Given('the attribute {string} from element {string} is not {string}', async ({ page }: TestFixtures, attrName: string, selector: string, expectedValue: string) => {
    await checkProperty(false, attrName, getLocator(page, selector, false), true, expectedValue);
  });

  Given('the cookie {string} contains the value {string}', async ({ context }: TestFixtures, cookieName: string, expectedValue: string) => {
    await checkCookieContent(context, cookieName, false, expectedValue);
  });

  Given('the cookie {string} does not contain the value {string}', async ({ context }: TestFixtures, cookieName: string, expectedValue: string) => {
    await checkCookieContent(context, cookieName, true, expectedValue);
  });

  Given('the cookie {string} exists', async ({ context }: TestFixtures, cookieName: string) => {
    await checkCookieExists(context, cookieName, false);
  });

  Given('the cookie {string} does not exist', async ({ context }: TestFixtures, cookieName: string) => {
    await checkCookieExists(context, cookieName, true);
  });

  Given('the element {string} is {int}px broad', async ({ page }: TestFixtures, selector: string, expectedSize: number) => {
    await checkDimension(getLocator(page, selector, false), false, expectedSize.toString(), 'broad');
  });

  Given('the element {string} is {int}px tall', async ({ page }: TestFixtures, selector: string, expectedSize: number) => {
    await checkDimension(getLocator(page, selector, false), false, expectedSize.toString(), 'tall');
  });

  Given('the element {string} is not {int}px broad', async ({ page }: TestFixtures, selector: string, expectedSize: number) => {
    await checkDimension(getLocator(page, selector, false), true, expectedSize.toString(), 'broad');
  });

  Given('the element {string} is not {int}px tall', async ({ page }: TestFixtures, selector: string, expectedSize: number) => {
    await checkDimension(getLocator(page, selector, false), true, expectedSize.toString(), 'tall');
  });

  Given('the element {string} is positioned at {int}px on the x axis', async ({ page }: TestFixtures, selector: string, expectedPosition: number) => {
    await checkOffset(getLocator(page, selector, false), false, expectedPosition.toString(), 'x');
  });

  Given('the element {string} is positioned at {int}px on the y axis', async ({ page }: TestFixtures, selector: string, expectedPosition: number) => {
    await checkOffset(getLocator(page, selector, false), false, expectedPosition.toString(), 'y');
  });

  Given('the element {string} is not positioned at {int}px on the x axis', async ({ page }: TestFixtures, selector: string, expectedPosition: number) => {
    await checkOffset(getLocator(page, selector, false), true, expectedPosition.toString(), 'x');
  });

  Given('the element {string} is not positioned at {int}px on the y axis', async ({ page }: TestFixtures, selector: string, expectedPosition: number) => {
    await checkOffset(getLocator(page, selector, false), true, expectedPosition.toString(), 'y');
  });

  Given('I have a screen that is {int} by {int} pixels', async ({ page }: TestFixtures, screenWidth: number, screenHeight: number) => {
    await setWindowSize(page, screenWidth.toString(), screenHeight.toString());
  });

  Given('I have closed all but the first window', async ({ context }: TestFixtures) => {
    await closeAllButFirstTab('window' as never, context);
  });

  Given('I have closed all but the first tab', async ({ context }: TestFixtures) => {
    await closeAllButFirstTab('tab' as never, context);
  });

  Given('a alertbox is opened', async ({ page }: TestFixtures) => {
    await checkModal(page, 'alertbox', '');
  });

  Given('a confirmbox is opened', async ({ page }: TestFixtures) => {
    await checkModal(page, 'confirmbox', '');
  });

  Given('a prompt is opened', async ({ page }: TestFixtures) => {
    await checkModal(page, 'prompt', '');
  });

  Given('a alertbox is not opened', async ({ page }: TestFixtures) => {
    await checkModal(page, 'alertbox', 'true');
  });

  Given('a confirmbox is not opened', async ({ page }: TestFixtures) => {
    await checkModal(page, 'confirmbox', 'true');
  });

  Given('a prompt is not opened', async ({ page }: TestFixtures) => {
    await checkModal(page, 'prompt', 'true');
  });
}
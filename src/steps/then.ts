import { getLocator } from '../support/lib/getLocator.js';
import isExisting from '../support/check/isExisting.js';
import waitFor from '../support/action/waitFor.js';
import type { BaseTestFixtures } from '../fixtures/baseFixtures.js';
import checkTitle from '../support/check/checkTitle.js';
import checkTitleContains from '../support/check/checkTitleContains.js';
import checkIfElementExists from '../support/lib/checkIfElementExists.js';
import isDisplayed from '../support/check/isDisplayed.js';
import waitForDisplayed from '../support/action/waitForDisplayed.js';
import checkWithinViewport from '../support/check/checkWithinViewport.js';
import compareText from '../support/check/compareText.js';
import checkEqualsText from '../support/check/checkEqualsText.js';
import checkContainsText from '../support/check/checkContainsText.js';
import checkContainsAnyText from '../support/check/checkContainsAnyText.js';
import checkIsEmpty from '../support/check/checkIsEmpty.js';
import checkURL from '../support/check/checkURL.js';
import checkURLPath from '../support/check/checkURLPath.js';
import checkInURLPath from '../support/check/checkInURLPath.js';
import checkProperty from '../support/check/checkProperty.js';
import checkFontProperty from '../support/check/checkFontProperty.js';
import checkSelected from '../support/check/checkSelected.js';
import isEnabled from '../support/check/isEnabled.js';
import checkCookieContent from '../support/check/checkCookieContent.js';
import checkCookieExists from '../support/check/checkCookieExists.js';
import checkDimension from '../support/check/checkDimension.js';
import checkOffset from '../support/check/checkOffset.js';
import checkClass from '../support/check/checkClass.js';
import checkNewWindow from '../support/check/checkNewWindow.js';
import checkIsOpenedInNewWindow from '../support/check/checkIsOpenedInNewWindow.js';
import checkFocus from '../support/check/checkFocus.js';
import checkModal from '../support/check/checkModal.js';
import checkModalText from '../support/check/checkModalText.js';

export function defineThenSteps<TestFixtures extends BaseTestFixtures>(
  Then: (pattern: string, fn: (...args: any[]) => Promise<void>) => void
) {
  Then('I expect that element {string} does exist', async ({ page }: TestFixtures, selector: string) => {
    await isExisting(getLocator(page, selector), false);
  });

  Then('I expect that element {string} does not exist', async ({ page }: TestFixtures, selector: string) => {
    await isExisting(getLocator(page, selector), true);
  });

  Then('I wait on element {string} for {int}ms to exist', async ({ page }: TestFixtures, selector: string, ms: number) => {
    await waitFor(getLocator(page, selector, true), ms.toString(), false, 'exist');
  });

  Then('I wait on element {string} for {int}ms to not exist', async ({ page }: TestFixtures, selector: string, ms: number) => {
    await waitFor(getLocator(page, selector, true), ms.toString(), true, 'exist');
  });

  Then('I expect that the title is {string}', async ({ page }: TestFixtures, expectedTitle: string) => {
    await checkTitle(page, false, expectedTitle);
  });

  Then('I expect that the title is not {string}', async ({ page }: TestFixtures, expectedTitle: string) => {
    await checkTitle(page, true, expectedTitle);
  });

  Then('I expect that the title contains {string}', async ({ page }: TestFixtures, expectedTitle: string) => {
    await checkTitleContains(page, false, expectedTitle);
  });

  Then('I expect that the title does not contain {string}', async ({ page }: TestFixtures, expectedTitle: string) => {
    await checkTitleContains(page, true, expectedTitle);
  });

  Then('I expect that element {string} does appear exactly {int} times', async ({ page }: TestFixtures, selector: string, count: number) => {
    await checkIfElementExists(getLocator(page, selector), false, count);
  });

  Then('I expect that element {string} is displayed', async ({ page }: TestFixtures, selector: string) => {
    await isDisplayed(getLocator(page, selector, true), false);
  });

  Then('I expect that element {string} becomes displayed', async ({ page }: TestFixtures, selector: string) => {
    await waitForDisplayed(getLocator(page, selector, true), undefined);
  });

  Then('I expect that element {string} becomes not displayed', async ({ page }: TestFixtures, selector: string) => {
    await waitForDisplayed(getLocator(page, selector, true), true);
  });

  Then('I expect that element {string} is within the viewport', async ({ page }: TestFixtures, selector: string) => {
    await checkWithinViewport(getLocator(page, selector), false);
  });

  Then('I expect that element {string} is not within the viewport', async ({ page }: TestFixtures, selector: string) => {
    await checkWithinViewport(getLocator(page, selector), true);
  });

  Then('I expect that element {string} contains the same text as element {string}', async ({ page }: TestFixtures, selector1: string, selector2: string) => {
    await compareText(getLocator(page, selector1), false, getLocator(page, selector2));
  });

  Then('I expect that element {string} does not contain the same text as element {string}', async ({ page }: TestFixtures, selector1: string, selector2: string) => {
    await compareText(getLocator(page, selector1), true, getLocator(page, selector2));
  });

  Then('I expect that element {string} matches the text {string}', async ({ page }: TestFixtures, selector: string, expectedText: string) => {
    await checkEqualsText('element', getLocator(page, selector), false, expectedText);
  });

  Then('I expect that element {string} does not match the text {string}', async ({ page }: TestFixtures, selector: string, expectedText: string) => {
    await checkEqualsText('element', getLocator(page, selector), true, expectedText);
  });

  Then('I expect that element {string} contains the text {string}', async ({ page }: TestFixtures, selector: string, expectedText: string) => {
    await checkContainsText('element', getLocator(page, selector), '' as ' not', expectedText);
  });

  Then('I expect that element {string} contains any text', async ({ page }: TestFixtures, selector: string) => {
    await checkContainsAnyText('element', getLocator(page, selector), undefined);
  });

  Then('I expect that element {string} is empty', async ({ page }: TestFixtures, selector: string) => {
    await checkIsEmpty('element', getLocator(page, selector), '' as ' not');
  });

  Then('I expect that element {string} is not empty', async ({ page }: TestFixtures, selector: string) => {
    await checkIsEmpty('element', getLocator(page, selector), ' not');
  });

  Then('I expect that the url is not {string}', async ({ page }: TestFixtures, expectedUrl: string) => {
    await checkURL(page, true, expectedUrl);
  });

  Then('I expect that the path is {string}', async ({ page }: TestFixtures, expectedPath: string) => {
    await checkURLPath(page, false, expectedPath);
  });

  Then('I expect that the path is not {string}', async ({ page }: TestFixtures, expectedPath: string) => {
    await checkURLPath(page, true, expectedPath);
  });

  Then('I expect the url to contain {string}', async ({ page }: TestFixtures, expectedUrlPart: string) => {
    await checkInURLPath(page, false, expectedUrlPart);
  });

  Then('I expect the url to not contain {string}', async ({ page }: TestFixtures, expectedUrlPart: string) => {
    await checkInURLPath(page, true, expectedUrlPart);
  });

  Then('I expect that the attribute {string} from element {string} is {string}', async ({ page }: TestFixtures, attrName: string, selector: string, expectedValue: string) => {
    await checkProperty(false, attrName, getLocator(page, selector), false, expectedValue);
  });

  Then('I expect that the css attribute {string} from element {string} is {string}', async ({ page }: TestFixtures, attrName: string, selector: string, expectedValue: string) => {
    await checkProperty(true, attrName, getLocator(page, selector), false, expectedValue);
  });

  Then('I expect that the attribute {string} from element {string} is not {string}', async ({ page }: TestFixtures, attrName: string, selector: string, expectedValue: string) => {
    await checkProperty(false, attrName, getLocator(page, selector), true, expectedValue);
  });

  Then('I expect that the css attribute {string} from element {string} is not {string}', async ({ page }: TestFixtures, attrName: string, selector: string, expectedValue: string) => {
    await checkProperty(true, attrName, getLocator(page, selector), true, expectedValue);
  });

  Then('I expect that the font attribute {string} from element {string} is {string}', async ({ page }: TestFixtures, attrName: string, selector: string, expectedValue: string) => {
    await checkFontProperty(false, attrName, getLocator(page, selector), false, expectedValue);
  });

  Then('I expect that the font css attribute {string} from element {string} is {string}', async ({ page }: TestFixtures, attrName: string, selector: string, expectedValue: string) => {
    await checkFontProperty(true, attrName, getLocator(page, selector), false, expectedValue);
  });

  Then('I expect that the font attribute {string} from element {string} is not {string}', async ({ page }: TestFixtures, attrName: string, selector: string, expectedValue: string) => {
    await checkFontProperty(false, attrName, getLocator(page, selector), true, expectedValue);
  });

  Then('I expect that the font css attribute {string} from element {string} is not {string}', async ({ page }: TestFixtures, attrName: string, selector: string, expectedValue: string) => {
    await checkFontProperty(true, attrName, getLocator(page, selector), true, expectedValue);
  });

  Then('I expect that checkbox {string} is checked', async ({ page }: TestFixtures, selector: string) => {
    await checkSelected(getLocator(page, selector, true), false);
  });

  Then('I expect that checkbox {string} is not checked', async ({ page }: TestFixtures, selector: string) => {
    await checkSelected(getLocator(page, selector, true), true);
  });

  Then('I expect that element {string} is selected', async ({ page }: TestFixtures, selector: string) => {
    await checkSelected(getLocator(page, selector), true);
  });

  Then('I expect that element {string} is not selected', async ({ page }: TestFixtures, selector: string) => {
    await checkSelected(getLocator(page, selector), true);
  });

  Then('I expect that element {string} is enabled', async ({ page }: TestFixtures, selector: string) => {
    await isEnabled(getLocator(page, selector), false);
  });

  Then('I expect that cookie {string} contains {string}', async ({ context }: TestFixtures, cookieName: string, expectedValue: string) => {
    await checkCookieContent(context, cookieName, false, expectedValue);
  });

  Then('I expect that cookie {string} does not contain {string}', async ({ context }: TestFixtures, cookieName: string, expectedValue: string) => {
    await checkCookieContent(context, cookieName, true, expectedValue);
  });

  Then('I expect that cookie {string} exists', async ({ context }: TestFixtures, cookieName: string) => {
    await checkCookieExists(context, cookieName, false);
  });

  Then('I expect that cookie {string} does not exist', async ({ context }: TestFixtures, cookieName: string) => {
    await checkCookieExists(context, cookieName, true);
  });

  Then('I expect that element {string} is {int}px broad', async ({ page }: TestFixtures, selector: string, expectedSize: number) => {
    await checkDimension(getLocator(page, selector), false, expectedSize.toString(), 'broad');
  });

  Then('I expect that element {string} is {int}px tall', async ({ page }: TestFixtures, selector: string, expectedSize: number) => {
    await checkDimension(getLocator(page, selector), false, expectedSize.toString(), 'tall');
  });

  Then('I expect that element {string} is not {int}px broad', async ({ page }: TestFixtures, selector: string, expectedSize: number) => {
    await checkDimension(getLocator(page, selector), true, expectedSize.toString(), 'broad');
  });

  Then('I expect that element {string} is not {int}px tall', async ({ page }: TestFixtures, selector: string, expectedSize: number) => {
    await checkDimension(getLocator(page, selector), true, expectedSize.toString(), 'tall');
  });

  Then('I expect that element {string} is positioned at {float}px on the x axis', async ({ page }: TestFixtures, selector: string, expectedPosition: number) => {
    await checkOffset(getLocator(page, selector), false, expectedPosition.toString(), 'x');
  });

  Then('I expect that element {string} is positioned at {float}px on the y axis', async ({ page }: TestFixtures, selector: string, expectedPosition: number) => {
    await checkOffset(getLocator(page, selector), false, expectedPosition.toString(), 'y');
  });

  Then('I expect that element {string} is not positioned at {float}px on the x axis', async ({ page }: TestFixtures, selector: string, expectedPosition: number) => {
    await checkOffset(getLocator(page, selector), true, expectedPosition.toString(), 'x');
  });

  Then('I expect that element {string} is not positioned at {float}px on the y axis', async ({ page }: TestFixtures, selector: string, expectedPosition: number) => {
    await checkOffset(getLocator(page, selector), true, expectedPosition.toString(), 'y');
  });

  Then('I expect that element {string} has the class {string}', async ({ page }: TestFixtures, selector: string, expectedClassName: string) => {
    await checkClass(getLocator(page, selector), 'has', expectedClassName);
  });

  Then('I expect that element {string} does not have the class {string}', async ({ page }: TestFixtures, selector: string, expectedClassName: string) => {
    await checkClass(getLocator(page, selector), 'does not have', expectedClassName);
  });

  Then('I expect a new window has been opened', async ({ context }: TestFixtures) => {
    await checkNewWindow(null as never, false, context);
  });

  Then('I expect a new window has not been opened', async ({ context }: TestFixtures) => {
    await checkNewWindow(null as never, true, context);
  });

  Then('I expect the url {string} is opened in a new window', async ({ context }: TestFixtures, expectedUrl: string) => {
    await checkIsOpenedInNewWindow(context, expectedUrl, 'window' as never);
  });

  Then('I expect the url {string} is opened in a new tab', async ({ context }: TestFixtures, expectedUrl: string) => {
    await checkIsOpenedInNewWindow(context, expectedUrl, 'tab' as never);
  });

  Then('I expect that element {string} is focused', async ({ page }: TestFixtures, selector: string) => {
    await checkFocus(getLocator(page, selector), false);
  });

  Then('I expect that element {string} is not focused', async ({ page }: TestFixtures, selector: string) => {
    await checkFocus(getLocator(page, selector), true);
  });

  Then('I wait on element {string} to {string}', async ({ page }: TestFixtures, selector: string, state: string) => {
    await waitFor(getLocator(page, selector, true), '3000', false, state);
  });

  Then('I wait on element {string} to not {string}', async ({ page }: TestFixtures, selector: string, state: string) => {
    await waitFor(getLocator(page, selector, true), '3000', true, state);
  });

  Then('I expect that a alertbox is opened', async ({ page }: TestFixtures) => {
    await checkModal(page, 'alertbox', '');
  });

  Then('I expect that a confirmbox is opened', async ({ page }: TestFixtures) => {
    await checkModal(page, 'confirmbox', '');
  });

  Then('I expect that a prompt is opened', async ({ page }: TestFixtures) => {
    await checkModal(page, 'prompt', '');
  });

  Then('I expect that a alertbox is not opened', async ({ page }: TestFixtures) => {
    await checkModal(page, 'alertbox', 'true');
  });

  Then('I expect that a confirmbox is not opened', async ({ page }: TestFixtures) => {
    await checkModal(page, 'confirmbox', 'true');
  });

  Then('I expect that a prompt is not opened', async ({ page }: TestFixtures) => {
    await checkModal(page, 'prompt', 'true');
  });

  Then('I expect that a alertbox contains the text {string}', async ({ page }: TestFixtures, expectedText: string) => {
    await checkModalText(page, 'alertbox', '', expectedText);
  });

  Then('I expect that a confirmbox contains the text {string}', async ({ page }: TestFixtures, expectedText: string) => {
    await checkModalText(page, 'confirmbox', '', expectedText);
  });

  Then('I expect that a prompt contains the text {string}', async ({ page }: TestFixtures, expectedText: string) => {
    await checkModalText(page, 'prompt', '', expectedText);
  });

  Then('I expect that a alertbox does not contain the text {string}', async ({ page }: TestFixtures, expectedText: string) => {
    await checkModalText(page, 'alertbox', 'not', expectedText);
  });

  Then('I expect that a confirmbox does not contain the text {string}', async ({ page }: TestFixtures, expectedText: string) => {
    await checkModalText(page, 'confirmbox', 'not', expectedText);
  });

  Then('I expect that a prompt does not contain the text {string}', async ({ page }: TestFixtures, expectedText: string) => {
    await checkModalText(page, 'prompt', 'not', expectedText);
  });
}


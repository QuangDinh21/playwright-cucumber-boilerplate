import { getLocator } from '../support/lib/getLocator.js';
import clickElement from '../support/action/clickElement.js';
import setInputField from '../support/action/setInputField.js';
import clearInputField from '../support/action/clearInputField.js';
import pause from '../support/action/pause.js';
import pressButton from '../support/action/pressButton.js';
import closeLastOpenedWindow from '../support/action/closeLastOpenedWindow.js';
import refreshPage from '../support/action/refreshPage.js';
import focusElement from '../support/action/focusElement.js';
import focusLastOpenedWindow from '../support/action/focusLastOpenedWindow.js';
import focusWindow from '../support/action/focusWindow.js';
import closeWindow from '../support/action/closeWindow.js';
import backToPage from '../support/action/backToPage.js';
import type { BaseTestFixtures } from '../fixtures/baseFixtures.js';
import dragElement from '../support/action/dragElement.js';
import setCookie from '../support/action/setCookie.js';
import deleteCookies from '../support/action/deleteCookies.js';
import scroll from '../support/action/scroll.js'
import handleModal from '../support/action/handleModal.js';
import setPromptText from '../support/action/setPromptText.js';
import selectOptionByIndex from '../support/action/selectOptionByIndex.js';
import selectOption from '../support/action/selectOption.js';
import moveTo from '../support/action/moveTo.js';
import switchIFrame from '../support/action/switchIFrame.js';
import uploadFile from '../support/action/uploadFile.js';

export function defineWhenSteps<TestFixtures extends BaseTestFixtures>(
  When: (pattern: string, fn: (...args: any[]) => Promise<void>) => void
) {
  When('I {string} on the {string}', async ({ page }: TestFixtures, action: string, selector: string) => {
    await clickElement(action as 'click' | 'doubleClick', getLocator(page, selector, true));
  });

  When('I click on the element {string}', async ({ page }: TestFixtures, selector: string) => {
    await clickElement('click', getLocator(page, selector, true));
  });

  When('I add {string} to the inputfield {string}', async ({ page }: TestFixtures, method: string, value: string, selector: string) => {
    await setInputField('add', value, getLocator(page, selector, true));
  });

  When('I set {string} to the inputfield {string}', async ({ page }: TestFixtures, value: string, selector: string) => {
    await setInputField('set', value, getLocator(page, selector, true));
  });

  When('I clear the inputfield {string}', async ({ page }: TestFixtures, selector: string) => {
    await clearInputField(getLocator(page, selector, true));
  });

  When('I drag element {string} to element {string}', async ({ page }: TestFixtures, sourceSelector: string, destinationSelector: string) => {
    await dragElement(getLocator(page, sourceSelector, true), getLocator(page, destinationSelector, true));
  });

  When('I set a cookie {string} with the content {string}', async ({ context }: TestFixtures, cookieName: string, cookieContent: string) => {
    await setCookie(context, cookieName, cookieContent);
  });

  When('I delete the cookie {string}', async ({ context }: TestFixtures, cookieName: string) => {
    await deleteCookies(context, cookieName);
  });

  When('I accept the alertbox after open it by clicking {string}', async ({ page }: TestFixtures, selector: string) => {
    await handleModal(page, 'accept', 'alertbox', getLocator(page, selector, true));
  });

  When('I accept the confirmbox after open it by clicking {string}', async ({ page }: TestFixtures, selector: string) => {
    await handleModal(page, 'accept', 'confirmbox', getLocator(page, selector, true));
  });

  When('I dismiss the confirmbox after open it by clicking {string}', async ({ page }: TestFixtures, selector: string) => {
    await handleModal(page, 'dismiss', 'confirmbox', getLocator(page, selector, true));
  });

  When('I accept the prompt after open it by clicking {string}', async ({ page }: TestFixtures, selector: string) => {
    await handleModal(page, 'accept', 'prompt', getLocator(page, selector, true));
  });

  When('I dismiss the prompt after open it by clicking {string}', async ({ page }: TestFixtures, selector: string) => {
    await handleModal(page, 'dismiss', 'prompt', getLocator(page, selector, true));
  });

  When('I enter {string} into the prompt after open it by clicking {string}', async ({ page }: TestFixtures, modalText: string, selector: string) => {
    await setPromptText(page, modalText, getLocator(page, selector, true));
  });

  When('I scroll to element {string}', async ({ page }: TestFixtures, selector: string) => {
    await scroll(getLocator(page, selector, true));
  });

  When('I focus on element {string}', async ({ page }: TestFixtures, selector: string) => {
    await focusElement(getLocator(page, selector, true));
  });

  When('I pause for {int}ms', async ({ context }: TestFixtures, ms: number) => {
    await pause(context, ms.toString());
  });

  When('I press {string}', async ({ page }: TestFixtures, key: string) => {
    await pressButton(page, key);
  });

  When('I press {string} on {string}', async ({ page }: TestFixtures, key: string, selector: string) => {
    const locator = getLocator(page, selector, true);
    await pressButton(page, key, locator);
  });

  When(
    "I close the last opened window",
    async ({ context }: TestFixtures) => {
      await closeLastOpenedWindow(null as never, context);
    }
  );

  When(
    "I focus the last opened window",
    async ({ context }: TestFixtures) => {
      await focusLastOpenedWindow(null as never, context);
    }
  );

  When(
    "I close the last opened tab",
    async ({ context }: TestFixtures) => {
      await closeLastOpenedWindow(null as never, context);
    }
  );

  When(
    "I focus the last opened tab",
    async ({ context }: TestFixtures) => {
      await focusLastOpenedWindow(null as never, context);
    }
  );

  When('I refresh the current page', async ({ page }: TestFixtures) => {
    await refreshPage(page);
  });

  When('I focus on window with url including {string}', async ({ context, page }: TestFixtures, value: string) => {
    await focusWindow(context, page, 'url', value);
  });

  When('I focus on window with title including {string}', async ({ context, page }: TestFixtures, value: string) => {
    await focusWindow(context, page, 'title', value);
  });

  When('I focus on window with element including {string}', async ({ context, page }: TestFixtures, value: string) => {
    const locatorValue = getLocator(page, value, true);
    await focusWindow(context, page, 'element', locatorValue);
  });

  When('I close window with url including {string}', async ({ context, page }: TestFixtures, value: string) => {
    await closeWindow(context, page, 'url', value);
  });

  When('I close window with title including {string}', async ({ context, page }: TestFixtures, value: string) => {
    await closeWindow(context, page, 'title', value);
  });

  When('I close window with element including {string}', async ({ context, page }: TestFixtures, value: string) => {
    const locatorValue = getLocator(page, value, true);
    await closeWindow(context, page, 'element', locatorValue);
  });

  When('I back to previous window', async ({ context }: TestFixtures) => {
    await pause(context, '500');
    await backToPage(context);
  });

  When('I select the {int}{string} option for element {string}', async ({ page }: TestFixtures, index: number, ordinal: string, selector: string) => {
    await selectOptionByIndex(index.toString(), ordinal as never, getLocator(page, selector, true));
  });

  When('I select the option with the {string} {string} for element {string}', async ({ page }: TestFixtures, selectionType: string, selectionValue: string, selector: string) => {
    await selectOption(selectionType as 'name' | 'value' | 'text', selectionValue, getLocator(page, selector, true));
  });

  When('I move to element {string} with an offset of {int},{int}', async ({ page }: TestFixtures, selector: string, x: number, y: number) => {
    await moveTo(getLocator(page, selector, true), x.toString(), y.toString());
  });

  When('I move to element {string}', async ({ page }: TestFixtures, selector: string) => {
    await moveTo(getLocator(page, selector, true), '', '');
  });

  When('I switch to the iframe {string}', async ({ page }: TestFixtures, selector: string) => {
    await switchIFrame(page, getLocator(page, selector, true));
  });

  When('I upload file {string} to the inputfield {string}', async ({ page }: TestFixtures, path: string, selector: string) => {
    await uploadFile(path, getLocator(page, selector, true));
  });
}
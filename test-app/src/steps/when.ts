import { createBdd } from 'playwright-bdd';
import { test, TestFixtures } from '../tests/fixtures';
import { defineWhenSteps } from '@gu-corp/playwright-cucumber-boilerplate/src/steps/when';
import focusWindowByUrl from '@gu-corp/playwright-cucumber-boilerplate/src/support/action/focusWindowByUrl';
import pause from '@gu-corp/playwright-cucumber-boilerplate/src/support/action/pause';

const { When } = createBdd(test);

defineWhenSteps<TestFixtures>(When);

When('I focus on hero page window', async ({ context }: TestFixtures) => {
  await pause(context, '500');
  const heroPageUrl = 'https://the-internet.herokuapp.com/';
  if (heroPageUrl) {
    await focusWindowByUrl(context, heroPageUrl);
  }
});
import { createBdd } from 'playwright-bdd';
import { test, TestFixtures } from '../tests/fixtures';
import { defineGivenSteps } from '@gu-corp/playwright-cucumber-boilerplate/src/steps/given';
import openWebsite from "@gu-corp/playwright-cucumber-boilerplate/src/support/action/openWebsite";

const { Given } = createBdd(test);

defineGivenSteps<TestFixtures>(Given);

Given('I open hero page url', async ({ page }: TestFixtures) => {
  const heroPageUrl = 'https://the-internet.herokuapp.com/';
  if (heroPageUrl) {
    await openWebsite(page, 'url', heroPageUrl);
  }
});
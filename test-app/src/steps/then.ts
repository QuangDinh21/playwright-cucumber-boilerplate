import { createBdd } from 'playwright-bdd';
import { test, TestFixtures } from '../tests/fixtures';
import { defineThenSteps } from '@gu-corp/playwright-cucumber-boilerplate/src/steps/then';

const { Then } = createBdd(test);

defineThenSteps<TestFixtures>(Then);
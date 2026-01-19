# playwright-cucumber-boilerplate

A reusable boilerplate package for writing end-to-end tests using [Playwright](https://playwright.dev/) and [Cucumber](https://cucumber.io/) with [playwright-bdd](https://github.com/vitalets/playwright-bdd).

## Features

- **Playwright Integration**: Full integration with Playwright for reliable end-to-end testing
- **Cucumber/BDD Support**: Write tests in Gherkin syntax using playwright-bdd
- **Reusable Package**: Install as an npm package in your projects
- **Predefined Steps**: Over 100 predefined step definitions covering common testing scenarios
- **TypeScript Support**: Fully typed with TypeScript for better developer experience
- **Flexible Locators**: Support for multiple locator strategies (CSS, text, testId, role, etc.)
- **Monorepo Structure**: Example app included to demonstrate usage

## Project Structure

This is a monorepo containing:

- **`packages/playwright-cucumber-boilerplate/`**: The reusable boilerplate package with step definitions and support functions
- **`apps/playwright-cucumber-boilerplate-example/`**: Example application demonstrating how to use the boilerplate

## Quick Start

### Option 1: Use the Boilerplate Package in Your Project

1. Install the package in your project:

```bash
npm install @gu-corp/playwright-cucumber-boilerplate
```

2. Install peer dependencies:

```bash
npm install @playwright/test playwright-bdd
```

3. Set up your Playwright configuration with BDD support. Create or update `playwright.config.ts`:

```typescript
import { defineConfig } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";

export default defineConfig({
  testDir: ".features-gen", // Generated BDD tests
  // ... your Playwright config
});

export const bddConfig = defineBddConfig({
  features: "./src/features/**/*.feature",
  steps: [
    "./src/steps/**/*.ts", // Your custom steps
  ],
});
```

4. Import and use the step definitions in your test setup:

```typescript
import {
  defineGivenSteps,
  defineWhenSteps,
  defineThenSteps,
} from "@gu-corp/playwright-cucumber-boilerplate";
import { createBdd } from "playwright-bdd";

const { Given, When, Then } = createBdd(test);

// Register boilerplate steps
defineGivenSteps(Given);
defineWhenSteps(When);
defineThenSteps(Then);

// Add your custom steps here
```

5. Create your feature files in `src/features/`:

```gherkin
Feature: Login
  As a user
  I want to login to the application
  So that I can access my account
  Scenario: Successful login
    Given I open the "url" "https://example.com"
    When I click on the element "button:Login"
    When I set "username" to the inputfield "input[name='email']"
    When I set "password123" to the inputfield "input[name='password']"
    When I click on the element "button:Submit"
    Then I expect that element "text:Welcome" does exist
```

6. Run your tests:

```bash
npx bddgen && playwright test
```

### Option 2: Use the Example App as a Template

1. Clone this repository:

```bash
git clone <repository-url>
cd playwright-cucumber-boilerplate
```

2. Install dependencies:

```bash
npm install
npm run bootstrap
```

3. Navigate to the example app:

```bash
cd apps/playwright-cucumber-boilerplate-example
```

4. Install the boilerplate package:

```bash
npm run install:boilerplate
```

5. Run the example tests:

```bash
npm run test
```

## How to Write Tests

Tests are written in [Gherkin syntax](https://cucumber.io/docs/gherkin/), which means you write what's supposed to happen in plain language. All test files are located in `./src/features/*` and have the file ending `.feature`.

### Example Feature File

```gherkin
Feature: Search functionality
  As a user
  I want to search for products
  So that I can find what I'm looking for
  Scenario: Search for a product
    Given I open the "url" "https://example.com"
    When I set "laptop" to the inputfield "input[type='search']"
    When I press "Enter"
    Then I expect that element "text:Search Results" does exist
    Then I expect that element "text:laptop" is displayed
```

## Locator Strategies

The boilerplate supports multiple locator strategies for finding elements:

### Locator Selector Formats

The `getLocator` function supports multiple selector formats for finding elements:

#### 1. Explicit Format: `"method:value"` or `"method:value,options"`

- **Test ID**: `"testId:connect-button"` → `page.getByTestId('connect-button')`
- **Text**: `"text:Welcome"` → `page.getByText('Welcome')`
- **Role**: `"role:button,Approve"` or `"role:button"` → `page.getByRole('button', { name: 'Approve' })`
- **Label**: `"label:Username"` → `page.getByLabel('Username')`
- **Placeholder**: `"placeholder:Enter email"` → `page.getByPlaceholder('Enter email')`
- **Alt Text**: `"alt:Logo"` → `page.getByAltText('Logo')`
- **Title**: `"title:Close"` → `page.getByTitle('Close')`

#### 2. CSS Selector with data-testid

- `"[data-testid='connect-button']"` → `page.getByTestId('connect-button')`
- `"button[data-testid='submit']"` → `page.getByTestId('submit').filter({ has: page.locator('button') })`

#### 3. Tag=Text Format

- `"button=Approve"` → `page.getByRole('button', { name: 'Approve' })`
- `"link=Home"` → `page.getByRole('link', { name: 'Home' })`
- `"h1=Welcome"` → `page.getByRole('heading', { level: 1, name: 'Welcome' })`

Supported tag mappings:

- `button`, `link`, `a` → role-based locators
- `input`, `textarea` → `textbox` role
- `h1`-`h6` → `heading` role with level

#### 4. Plain String (Alphanumeric, dash, underscore, spaces)

- `"Welcome to Dashboard"` → tries `page.getByTestId()` first, then `page.getByText()`
- `"connect-button"` → tries `page.getByTestId()` first, then `page.getByText()`

#### 5. CSS Selector

- `"#myId"` → `page.locator('#myId')`
- `".myClass"` → `page.locator('.myClass')`
- `"div > span"` → `page.locator('div > span')`
- `"button:has-text('Submit')"` → `page.locator("button:has-text('Submit')")`
- Complex selectors with spaces, `>`, `+`, `~` → uses `page.locator()` as-is

Examples:

```gherkin
When I click on the element "testId:submit-button"
When I click on the element "role:button,Submit"
When I set "value" to the inputfield "label:Email"
```

## Available Step Definitions

### Given Steps

- `I open the (url|site) {string}` - Open a URL or site
- `the element {string} is (not) displayed` - Check element visibility
- `the element {string} is (not) enabled` - Check if element is enabled
- `the element {string} is (not) selected` - Check if element is selected
- `the checkbox {string} is (not) checked` - Check checkbox state
- `there is (an|no) element {string} on the page` - Check element existence
- `the title is (not) {string}` - Check page title
- `the element {string} contains (not) the same text as element {string}` - Compare element texts
- `the (element|button) {string} (not) matches the text {string}` - Check element text matches exactly
- `the (element|button|container) {string} (not) contains the text {string}` - Check element text content
- `the (element|button) {string} (not) contains any text` - Check if element has any text
- `the (element|button) {string} is (not) empty` - Check if element is empty
- `the page url is (not) {string}` - Check page URL
- `the (css) attribute {string} from element {string} is (not) {string}` - Check element attribute
- `the cookie {string} contains (not) the value {string}` - Check cookie value
- `the cookie {string} does (not) exist` - Check cookie existence
- `the element {string} is (not) {int}px (broad|tall)` - Check element dimensions
- `the element {string} is (not) positioned at {int}px on the (x|y) axis` - Check element position
- `I have a screen that is {int} by {int} pixels` - Set browser window size
- `I have closed all but the first {string}` - Close all but first window/tab
- `a (alertbox|confirmbox|prompt) is (not) opened` - Check if modal is opened

### When Steps

- `I (click|doubleClick) on the {string}` - Click or double-click an element
- `I (add|set) {string} to the inputfield {string}` - Add or set text to input field
- `I clear the inputfield {string}` - Clear input field
- `I drag element {string} to element {string}` - Drag and drop element
- `I set a cookie {string} with the content {string}` - Set cookie
- `I delete the cookie {string}` - Delete cookie
- `I (accept|dismiss) the (alertbox|confirmbox|prompt) after open it by clicking {string}` - Accept or dismiss modal/dialog
- `I enter {string} into the prompt after open it by clicking {string}` - Click the prompt button and enter text into the prompt dialog
- `I scroll to element {string}` - Scroll to element
- `I focus on element {string}` - Focus on an element (useful for input fields before pressing keys)
- `I pause for {int}ms` - Pause execution
- `I press {string}` - Press a key
- `I press {string} on {string}` - Focus on an element and press a key
- `I select the {int} option for element {string}` - Select dropdown option by index
- `I select the option with the (name|value|text) {string} for element {string}` - Select dropdown option by name/value/text
- `I move to element {string}` - Move mouse to element (hover)
- `I move to element {string} with an offset of {int},{int}` - Move mouse to element with x,y offset
- `I switch to the iframe {string}` - Switch to iframe
- `I close the last opened (window|tab)` - Close last opened window/tab
- `I focus the last opened (window|tab)` - Focus last opened window/tab
- `I refresh the current page` - Refresh page
- `I focus on window with (url|title|element) including {string}` - Focus on window by type
- `I close window with (url|title|element) including {string}` - Close window by type
- `I back to previous window` - Go back to previous window
- `I upload file {string} to the inputfield {string}` - Upload file to input

### Then Steps

- `I expect that element {string} does exist` - Check element exists
- `I expect that element {string} does not exist` - Check element doesn't exist
- `I wait on element {string} for {int}ms to exist` - Wait for element to exist
- `I wait on element {string} for {int}ms to not exist` - Wait for element to not exist
- `I expect that the title is {string}` - Check page title
- `I expect that the title is not {string}` - Check page title is not
- `I expect that the title contains {string}` - Check title contains text
- `I expect that the title does not contain {string}` - Check title does not contain text
- `I expect that element {string} does (not) appear exactly {int} times` - Check element count
- `I expect that element {string} is (not) displayed` - Check element visibility
- `I expect that element {string} becomes (not) displayed` - Wait for element to become visible
- `I expect that element {string} is (not) within the viewport` - Check if element is in viewport
- `I expect that element {string} (not) contains the same text as element {string}` - Compare element texts
- `I expect that (element|button) {string} (not) matches the text {string}` - Check element text matches exactly
- `I expect that (element|button|container) {string} (not) contains the text {string}` - Check element text content
- `I expect that (element|button) {string} (not) contains any text` - Check if element has text
- `I expect that (element|button) {string} is (not) empty` - Check if element is empty
- `I expect that the url is (not) {string}` - Check URL
- `I expect that the path is (not) {string}` - Check URL path
- `I expect the url to (not) contain {string}` - Check URL contains text
- `I expect that the (css) attribute {string} from element {string} is (not) {string}` - Check element attribute
- `I expect that the font (css) attribute {string} from element {string} is (not) {string}` - Check font attribute
- `I expect that checkbox {string} is (not) checked` - Check checkbox state
- `I expect that element {string} is (not) selected` - Check selection state
- `I expect that element {string} is (not) enabled` - Check if element is enabled
- `I expect that cookie {string} (not) contains {string}` - Check cookie value
- `I expect that cookie {string} (not) exists` - Check cookie existence
- `I expect that element {string} is (not) {int}px (broad|tall)` - Check element dimensions
- `I expect that element {string} is (not) positioned at {float}px on the (x|y) axis` - Check element position
- `I expect that element {string} (has|does not have) the class {string}` - Check element class
- `I expect a new {string} has (not) been opened` - Check if new window/tab opened
- `I expect the url {string} is opened in a new {string}` - Check if URL is opened in new window/tab
- `I expect that element {string} is (not) focused` - Check if element is focused
- `I wait on element {string} for {int}ms to (not) exist` - Wait for element existence state
- `I wait on element {string} to (not) {string}` - Wait for element state
- `I expect that a (alertbox|confirmbox|prompt) is (not) opened` - Check if modal is opened
- `I expect that a (alertbox|confirmbox|prompt) (not) contains the text {string}` - Check modal text

## Running Tests

### Run all tests

```bash
npm run test
```

This will:

1. Generate test files from feature files using `bddgen`
2. Run Playwright tests

### Run specific feature

```bash
npx playwright test --grep "Feature Name"
```

### Run with specific browser

```bash
npx playwright test --project=chromium
```

### Run in headed mode

```bash
ENABLE_HEADLESS_MODE=false npm run test
```

### Run with different screenshot mode

```bash
SCREENSHOT_MODE=on npm run test
```

Options: `on`, `off`, `only-on-failure` (default)

## Configuration

### Playwright Configuration

Configure your tests in `playwright.config.ts`. See the [Playwright documentation](https://playwright.dev/docs/test-configuration) for all available options.

### Environment Variables

- `SCREENSHOT_MODE`: Control screenshot behavior (`on`, `off`, `only-on-failure`)
- `ENABLE_HEADLESS_MODE`: Run tests in headless mode (`true`/`false`)
- `MAX_INSTANCES`: Number of parallel workers

### BDD Configuration

Configure BDD in your `playwright.config.ts`:

```typescript
export const bddConfig = defineBddConfig({
  features: "./src/features/**/*.feature",
  steps: ["./src/steps/**/*.ts"],
});
```

## Adding Custom Steps

You can add your own step definitions alongside the boilerplate steps:

1. Create your step files in `src/steps/`:

```typescript
import { createBdd } from "playwright-bdd";

const { Given, When, Then } = createBdd(test);

Given("I login as {string}", async ({ page }, username) => {
  // Your custom step implementation
});
```

2. Make sure your step files are included in the BDD config:

```typescript
export const bddConfig = defineBddConfig({
  features: "./src/features/**/*.feature",
  steps: [
    "./src/steps/**/*.ts", // Includes your custom steps
  ],
});
```

## Using Tags

You can mark features or scenarios with tags to run specific tests:

```gherkin
@smoke
Feature: Login functionality
  @critical
  Scenario: User can login
    Given ...
```

Run tests with specific tags:

```bash
npx playwright test --grep "@smoke"
```

## Pending Tests

Mark tests as pending to skip them:

```gherkin
@Pending
Feature: Future feature
  Scenario: Not implemented yet
    Given ...
```

## Comments

Add comments in your feature files:

```gherkin
# This is a single line comment
Feature: Example
  Scenario: Test
    Given I open the "url" "https://example.com"
    # Another comment
    When I click on the element "button:Submit"
```

## Development

### Building the Boilerplate Package

```bash
cd packages/playwright-cucumber-boilerplate
npm run build
```

### Packing the Boilerplate Package

```bash
cd packages/playwright-cucumber-boilerplate
npm run pack
```

This creates a `.tgz` file that can be installed in your projects.

### Bootstrap Monorepo

```bash
npm run bootstrap
```

This installs dependencies for all packages in the monorepo.

## License

ISC

## Author

G.U.Technologies
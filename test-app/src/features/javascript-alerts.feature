Feature: JavaScript Alerts
  As a user
  I want to interact with JavaScript alerts
  So that I can test alert handling

  Scenario: Complete JavaScript alerts flow - handle alert, confirm accept, and prompt
    Given I open hero page url
    When I click on the "text:JavaScript Alerts"
    # Handle JavaScript Alert
    Then I expect that element "role:button,Click for JS Alert" is displayed
    When I accept the alertbox after open it by clicking "role:button,Click for JS Alert"
    Then I expect that element "text:You successfully clicked an alert" is displayed
    # Handle JavaScript Confirm - Accept
    Then I expect that element "role:button,Click for JS Confirm" is displayed
    When I accept the confirmbox after open it by clicking "role:button,Click for JS Confirm"
    Then I expect that element "text:You clicked: Ok" is displayed
    Then I expect that element "role:button,Click for JS Confirm" is displayed
    When I dismiss the confirmbox after open it by clicking "role:button,Click for JS Confirm"
    Then I expect that element "text:You clicked: Cancel" is displayed
    # Handle JavaScript Prompt
    Then I expect that element "role:button,Click for JS Prompt" is displayed
    When I enter "Test Prompt Text" into the prompt after open it by clicking "role:button,Click for JS Prompt"
    Then I expect that element "text:You entered: Test Prompt Text" is displayed


Feature: Dynamic Controls
  As a user
  I want to interact with dynamic controls
  So that I can test dynamic form controls

  Scenario: Complete dynamic controls flow - enable/disable checkbox and input
    Given I open hero page url
    When I click on the "text:Dynamic Controls"
    When I pause for 1000ms
    Then I expect that element "text:Dynamic Controls" is displayed
    Then I expect that element "input[type='checkbox']" is displayed
    Then I expect that checkbox "input[type='checkbox']" is not checked
    When I click on the "input[type='checkbox']"
    Then I expect that checkbox "input[type='checkbox']" is checked
    Then I expect that element "role:button,Remove" is displayed
    When I click on the "role:button,Remove"
    Then I wait on element "text:It's gone!" for 5000ms to exist
    Then I expect that element "input[type='checkbox']" does not exist
    Then I expect that element "role:button,Enable" is displayed
    When I click on the "role:button,Enable"
    Then I wait on element "text:It's enabled!" for 5000ms to exist
    Then I expect that element "input[type='text']" is enabled

Feature: Inputs
  As a user
  I want to interact with input fields
  So that I can test input functionality

  Scenario: Complete input flow - enter number, clear, and re-enter value
    Given I open hero page url
    When I click on the "text:Inputs"
    Then I expect that element "input[type='number']" is displayed
    # Enter initial value
    When I set "12345" to the inputfield "input[type='number']"
    Then I expect that element "input[type='number']" contains the text "12345"
    # Clear and re-enter value
    When I set "999" to the inputfield "input[type='number']"
    When I clear the inputfield "input[type='number']"
    Then I expect that element "input[type='number']" is empty
    When I set "888" to the inputfield "input[type='number']"
    Then I expect that element "input[type='number']" contains the text "888"

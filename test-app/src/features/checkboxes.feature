Feature: Checkboxes
  As a user
  I want to interact with checkboxes
  So that I can test checkbox functionality

  Scenario: Check and uncheck checkboxes and verify default states
    Given I open hero page url
    When I click on the "text:Checkboxes"
    Then I expect that element "input[type='checkbox']" does appear exactly 2 times
    Then I expect that checkbox "role:checkbox" is not checked
    When I click on the "role:checkbox"
    Then I expect that checkbox "role:checkbox" is checked
    When I click on the "role:checkbox"
    Then I expect that checkbox "role:checkbox" is not checked

Feature: Add/Remove Elements
  As a user
  I want to add and remove elements from the page
  So that I can test dynamic element manipulation

  Scenario: Add and remove elements
    Given I open hero page url
    When I click on the "text:Add/Remove Elements"
    Then I expect that element "text:Add Element" is displayed
    When I click on the "text:Add Element"
    Then I expect that element "button=Delete" does exist
    When I click on the "text:Add Element"
    Then I expect that element "button=Delete" does appear exactly 2 times
    When I click on the "button=Delete"
    Then I expect that element "button=Delete" does appear exactly 1 times
    When I click on the "button=Delete"
    Then I expect that element "button=Delete" does not exist

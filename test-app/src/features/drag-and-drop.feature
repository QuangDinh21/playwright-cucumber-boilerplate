Feature: Drag and Drop
  As a user
  I want to drag and drop elements
  So that I can test drag and drop functionality

  Scenario: Complete drag and drop flow - drag element A to element B
    Given I open hero page url
    When I click on the "text:Drag and Drop"
    Then I expect that element "text:Drag and Drop" is displayed
    Then I expect that element "#column-a" is displayed
    Then I expect that element "#column-b" is displayed
    When I drag element "#column-a" to element "#column-b"
    Then I expect that element "#column-b" contains the text "A"

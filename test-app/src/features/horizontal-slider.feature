Feature: Horizontal Slider
  As a user
  I want to interact with a horizontal slider
  So that I can test slider functionality

  Scenario: Complete horizontal slider flow - move slider and verify value
    Given I open hero page url
    When I click on the "text:Horizontal Slider"
    Then I expect that element "text:Horizontal Slider" is displayed
    Then I expect that element "input[type='range']" is displayed
    When I set "5" to the inputfield "input[type='range']"
    Then I expect that element "span#range" contains the text "5"

Feature: Dropdown
  As a user
  I want to interact with a dropdown
  So that I can test dropdown functionality

  Scenario: Verify dropdown exists and options are available
    Given I open hero page url
    When I click on the "text:Dropdown"
    Then I expect that element "select#dropdown" is displayed
    Then I expect that element "select#dropdown" is enabled
    Then I expect that element "select#dropdown" does exist
    Then I expect that element "select#dropdown option" does exist
    Then I expect that element "select#dropdown option" does appear exactly 3 times

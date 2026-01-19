Feature: Key Presses
  As a user
  I want to test key press functionality
  So that I can verify keyboard interactions

  Scenario: Complete key press flow - press Enter and Space keys
    Given I open hero page url
    When I click on the "text:Key Presses"
    Then I expect that element "#target" is displayed
    # Press Enter key
    When I focus on element "#target"
    When I press "Space"
    Then I expect that element "text:You entered: SPACE" is displayed
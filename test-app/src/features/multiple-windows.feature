Feature: Multiple Windows
  As a user
  I want to interact with multiple windows
  So that I can test multi-window functionality

  Scenario: Complete multiple windows flow - open new window and verify content
    Given I open hero page url
    When I click on the "text:Multiple Windows"
    Then I wait on element "text:Opening a new window" for 5000ms to exist
    Then I expect that element "role:link,Click Here" is displayed
    When I click on the "role:link,Click Here"
    When I pause for 3000ms
    When I focus on window with url including "https://the-internet.herokuapp.com/windows/new"
    Then I wait on element "text:New Window" for 5000ms to exist
    When I close the last opened window
    Then I wait on element "text:Opening a new window" for 5000ms to exist

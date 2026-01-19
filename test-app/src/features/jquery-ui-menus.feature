Feature: JQuery UI Menus
  As a user
  I want to interact with jQuery UI menus
  So that I can test menu navigation functionality

  Scenario: Complete jQuery UI menus flow - navigate through menu items
    Given I open hero page url
    When I click on the "text:JQuery UI Menus"
    Then I wait on element "text:JQuery UI Menus" for 5000ms to exist
    Then I expect that element "#ui-id-3" is displayed
    When I move to element "#ui-id-3"
    Then I wait on element "#ui-id-4" for 2000ms to exist
    When I click on the "#ui-id-4"
    Then I wait on element "text:Back to JQuery UI" for 5000ms to exist

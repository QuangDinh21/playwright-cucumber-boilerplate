Feature: Infinite Scroll
  As a user
  I want to test infinite scroll functionality
  So that I can verify content loads on scroll

  Scenario: Complete infinite scroll flow - scroll and verify content loads
    Given I open hero page url
    When I click on the "text:Infinite Scroll"
    Then I expect that element "text:Infinite Scroll" is displayed
    Then I wait on element "div.jscroll-added" for 3000ms to exist
    When I scroll to element "text:Powered by "
    Then I wait on element "div.jscroll-added" for 3000ms to exist
    Then I expect that element "div.jscroll-added" does appear exactly 1 times

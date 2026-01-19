Feature: Dynamic Content
  As a user
  I want to view dynamic content
  So that I can test content loading

  Scenario: Verify dynamic content loads and refreshes
    Given I open hero page url
    When I click on the "text:Dynamic Content"
    Then I expect that element "text:Dynamic Content" is displayed
    Then I expect that element "text:Dynamic Content" contains any text
    Then I wait on element "img[src*='/img/avatars/']" for 2000ms to exist
    Then I expect that element "img[src*='/img/avatars/']" does exist
    Then I expect that element "img[src*='/img/avatars/']" does appear exactly 3 times
    When I refresh the current page
    Then I wait on element "img[src*='/img/avatars/']" for 2000ms to exist
    Then I expect that element "img[src*='/img/avatars/']" does exist
    Then I expect that element "img[src*='/img/avatars/']" does appear exactly 3 times
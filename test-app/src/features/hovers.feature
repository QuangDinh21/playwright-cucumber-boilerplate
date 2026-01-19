Feature: Hovers
  As a user
  I want to hover over elements
  So that I can test hover functionality

  Scenario: Complete hover flow - hover over image, verify information, and click profile link
    Given I open hero page url
    When I click on the "text:Hovers"
    Then I expect that element "text:Hovers" is displayed
    Then I expect that element ".figure:first-of-type" is displayed
    When I move to element ".figure:first-of-type"
    Then I expect that element "text:name: user1" is displayed
    Then I expect that element "role:link,View profile" is displayed
    When I click on the "role:link,View profile"
    Then I expect that the url is not "https://the-internet.herokuapp.com/hovers"

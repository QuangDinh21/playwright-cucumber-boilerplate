Feature: Form Authentication
  As a user
  I want to login to a secure area
  So that I can access protected content

  Scenario: Complete authentication flow with failed login, successful login, and logout
    Given I open hero page url
    When I click on the "text:Form Authentication"
    Then I expect that element "label:Username" is displayed
    # Attempt failed login
    When I set "wronguser" to the inputfield "label:Username"
    When I set "wrongpassword" to the inputfield "label:Password"
    When I click on the "role:button,Login"
    Then I expect that element "text:Your username is invalid!" is displayed
    # Perform successful login
    When I set "tomsmith" to the inputfield "label:Username"
    When I set "SuperSecretPassword!" to the inputfield "label:Password"
    When I click on the "role:button,Login"
    Then I expect that element "text:You logged into a secure area!" is displayed
    Then I expect that element "role:link,Logout" is displayed
    # Perform logout
    When I click on the "a[href='/logout']"
    Then I wait on element "text:You logged out of the secure area!" for 5000ms to exist

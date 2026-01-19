Feature: File Upload
  As a user
  I want to upload files
  So that I can test file upload functionality

  Scenario: Complete file upload flow - select and upload file
    Given I open hero page url
    When I click on the "text:File Upload"
    Then I wait on element "text:Choose a file on your system and then click upload. Or, drag and drop a file into the area below." for 5000ms to exist
    Then I expect that element "input[type='file']" is displayed
    When I upload file "./images/cheems.png" to the inputfield "input[type='file']"

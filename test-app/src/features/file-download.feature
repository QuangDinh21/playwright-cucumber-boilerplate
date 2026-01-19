Feature: File Download
  As a user
  I want to download files
  So that I can test file download functionality

  Scenario: Verify download link exists and click to download
    Given I open hero page url
    When I click on the "text:File Download"
    Then I expect that element "text:File Downloader" is displayed
    Then I expect that element "a[href^='download/']" does exist
    Then I expect that element "a[href^='download/']" is displayed
    When I click on the "a[href^='download/']"
    When I pause for 2000ms

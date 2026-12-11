Feature: Cinema ticket booking

  Background:
    Given user is on the cinema website
    And user selects a day
    And user selects movie "Need for Speed" and session "20:00"

  Scenario: Booking one standard seat
    When user selects 1 standard seat
    And user books selected seats
    Then user sees the booking confirmation page

  Scenario: Booking two standard seats
    When user selects 2 standard seats
    And user books selected seats
    Then user sees the booking confirmation page

  Scenario: Attempt to book without selecting a seat
    Then booking button is disabled
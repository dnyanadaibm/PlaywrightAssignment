Feature: EventHub Full Booking Flow

  Background:
    Given User launches EventHub application

  @login
  Scenario: User can log in successfully
    When User logs in with valid credentials
    Then User should be on the home page

  @booking
  Scenario: Create a new event and complete full booking
    When User logs in with valid credentials
    Then User should be on the home page
    When User creates a new event with unique event details
    Then The event should be created successfully
    When User searches for the created event on the home page
    And User opens the event details page
    When User clicks Book Now
    And User selects ticket quantity and confirms booking
    Then The booking should be confirmed successfully

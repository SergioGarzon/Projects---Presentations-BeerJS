Feature: Otro test

  Background:
    * url 'https://reqres.in'

  Scenario: Obtener los usuarios
    Given path '/api/users?page=2'
    When method get
    Then status 401


  Scenario: Escenario de eventos
    * def createNewEvent = 
    """
    {
    "nombreEvento": "BeerJS",
    "tematica": "JavaScript"
    }
    """
    Given path '/api/events'
    And request createNewEvent
    When method post
    Then status 200

Feature: Otro test

  Background:
    * url 'https://reqres.in'

  Scenario: Obtener los usuarios
    Given path '/api/users?page=2'
    When method get
    Then status 401


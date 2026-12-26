/// <reference types="cypress" />

describe('User flow 4: Filtering the library', () => {
  const genreFilterName = '3D platformer'
  const platformFilterName = 'Steam for Windows'

  it(`User expands the filter dropdown, checks the box for "${genreFilterName}", clicks the first game card from the list, which has "${genreFilterName}" underneath "Genre(s)"`, () => {

    cy.visit('/')

    cy.get('[data-cy="filter-dropdown-btn"]').click()
    cy.get(`[name="${genreFilterName}"]`).click()

    cy.get('[data-cy-array="toggle-read-more"]').eq(0).click()

    cy.get('[data-cy-array="game-card"]').eq(0).within(() => {
      cy.contains('[data-cy="genre-list"] li', genreFilterName, { matchCase: false}).should('be.visible')
    })
  })

  it(`User expands the filter dropdown, checks the box for "${platformFilterName}", clicks the first game card from the list, which has "${platformFilterName}" underneath "Platform(s)"`, () => {

    cy.visit('/')

    cy.get('[data-cy="filter-dropdown-btn"]').click()
    cy.get(`[name="${platformFilterName}"]`).click()

    cy.get('[data-cy-array="toggle-read-more"]').eq(0).click()

    cy.get('[data-cy-array="game-card"]').eq(0).within(() => {
      cy.contains('[data-cy="platform-list"] li', platformFilterName, { matchCase: false}).should('be.visible')
    })
  })
})
/// <reference types="cypress" />

describe('User flow 3: Expanding/ closing & favoring a game card', () => {
  const gameCardSlug = 'hollow-knight:-silksong' //use kebab-case and include characters such as :
  
  it('User clicks a game card, "Available on:" shows up in the DOM', () => {
    cy.visit('/')

    cy.get(`[data-cy="${gameCardSlug}"]`).click()
    cy.get(`[data-cy="${gameCardSlug}-available-on-header"]`).should('have.text', 'Available on:')
  })

  it('User clicks a game card, then closes it, "Available on:" does not exist in the DOM', () => {
    cy.visit('/')

    const toggle = `[data-cy="${gameCardSlug}-toggle-read-more"]`
    const header = `[data-cy="${gameCardSlug}-available-on-header"]`

    cy.get(toggle).click('topLeft')
    cy.get(header).should('exist')

    cy.get(toggle).click('topLeft')
    cy.get(header).should('not.exist')
  })

  it('User clicks a game card, clicks "Add to favorites", reload the page and "Available on:" exists in the DOM without having to click the game card', () => {
    cy.visit('/')

    cy.get(`[data-cy="${gameCardSlug}"]`).click()
    cy.get(`[data-cy="${gameCardSlug}-toggle-favorite"]`).click()

    cy.reload()
    cy.get(`[data-cy="${gameCardSlug}-available-on-header"]`).should('have.text', 'Available on:')
  })
})
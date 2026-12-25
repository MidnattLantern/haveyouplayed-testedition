/// <reference types="cypress" />

const slideAnimationDuration = 500

describe('User flow: accessing and using the nav-bar (phone) to navigate across the page', () => {
  it('NavBar toggle button is set to hide, and the NavBar is not visible', () => {
    cy.viewport(375, 800)
    cy.visit('/')
    cy.wait(slideAnimationDuration)

    // cy.get('[data-cy="link-to-library"]').should('be.visible') // faulty: Not visible on screen, it's positioned outside viewport (-100vw) so it should fail
    cy.get('[data-cy="link-to-library"]').should(($el) => { // Claude's solution, element positioned outside viewport now doesn't count.
      const rect = $el[0].getBoundingClientRect()
      expect(rect.right).to.be.at.most(0)
    })
  })

  it('NavBar toggle button is toggled to be set as show, and the NavBar is visible', () => {
    cy.viewport(375, 800)
    cy.visit('/')
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="toggle-navbar-btn"]').click()
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="link-to-library"]').should(($el) => {
      const rect = $el[0].getBoundingClientRect()
      expect(rect.right).to.be.at.least(0)
    })
  })
})

// snippet for checking destination
    // cy.get('#library').should(($el) => {
    //   const { top, bottom } = $el[0].getBoundingClientRect()
    //   const viewportHeight = Cypress.config('viewportHeight')

    //   expect(top, 'top edge').to.be.lessThan(viewportHeight)
    //   expect(bottom, 'bottom edge').to.be.greaterThan(0)
    // })
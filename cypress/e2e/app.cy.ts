/// <reference types="cypress" />

const slideAnimationDuration = 500

describe('User flow 1a: Accessing and using the nav-bar (phone) to navigate across the page', () => {
  it('NavBar toggle button is set to hide, and the link to "Library" within the NavBar is not visible', () => {
    cy.viewport(375, 800)
    cy.visit('/')
    cy.wait(slideAnimationDuration)

    // cy.get('[data-cy="link-to-library"]').should('be.visible') // faulty: Not visible on screen, it's positioned outside viewport (-100vw) so it should fail
    cy.get('[data-cy="link-to-library"]').should(($linkDom) => { // Claude's solution, comparing a DOM's edge position to viewport
      const visibleArea = $linkDom[0].getBoundingClientRect()
      expect(visibleArea.right).to.be.at.most(0)
    })
  })

  it('NavBar toggle button is toggled to be set as show, and the link to "Library" within the NavBar is visible', () => {
    cy.viewport(375, 800)
    cy.visit('/')
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="toggle-navbar-btn"]').click()
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="link-to-library"]').should(($linkDom) => {
      const visibleArea = $linkDom[0].getBoundingClientRect()
      expect(visibleArea.right).to.be.at.least(0)
    })
  })

  it('NavBar toggle button is set to hide, but the link to "Library" within the NavBar is visible when user is focusing within', () => {
    cy.viewport(375, 800)
    cy.visit('/')
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="link-to-library"]').focus()
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="link-to-library"]').should(($linkDom) => {
      const visibleArea = $linkDom[0].getBoundingClientRect()
      expect(visibleArea.right).to.be.at.least(0)
    })
  })

  it('NavBar toggle button is set to hide, user is focusing within targeting "Library", then the link to "Library" within the NavBar is no longer visible when blurring', () => {
    cy.viewport(375, 800)
    cy.visit('/')
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="link-to-library"]').focus()
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="link-to-library"]').should(($linkDom) => {
      const visibleArea = $linkDom[0].getBoundingClientRect()
      expect(visibleArea.right).to.be.at.least(0)
    })

    cy.get('[data-cy="link-to-library"]').blur()
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="link-to-library"]').should(($linkDom) => {
      const visibleArea = $linkDom[0].getBoundingClientRect()
      expect(visibleArea.right).to.be.at.most(0)
    })
  })

  it('NavBar toggle button is set to show, user is focusing within targeting "Library", and the link to "Library" within the NavBar is still visible when blurring', () => {
    cy.viewport(375, 800)
    cy.visit('/')
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="toggle-navbar-btn"]').click()
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="link-to-library"]').focus()
    cy.get('[data-cy="link-to-library"]').blur()

    cy.get('[data-cy="link-to-library"]').should(($linkDom) => {
      const visibleArea = $linkDom[0].getBoundingClientRect()
      expect(visibleArea.right).to.be.at.least(0)
    })
  })

  it('User reach the "Library" link while NavBar toggle button is set to hide, via focus-within, and clicking redirects the user to the library section of the page, where the string "Library" is visible on the screen', () => {
    cy.viewport(375, 800)
    cy.visit('/')
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="link-to-library"]').focus()
    cy.get('[data-cy="link-to-library"]').click()

    cy.hash().should('eq', '#library')
    cy.get('#library').should(($libraryHeaderDom) => {
      const { top, bottom } = $libraryHeaderDom[0].getBoundingClientRect()
      const wh = Cypress.config('viewportHeight')

      expect(top, 'top edge').to.be.lessThan(wh)
      expect(bottom, 'bottom edge').to.be.greaterThan(0)
    })
  })

  it('User reach the "Library" link while NavBar toggle button is set to show, and clicking redirects the user to the library section of the page, where the string "Library" is visible on the screen', () => {
    cy.viewport(375, 800)
    cy.visit('/')
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="toggle-navbar-btn"]').click()
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="link-to-library"]').focus()
    cy.get('[data-cy="link-to-library"]').click()

    cy.hash().should('eq', '#library')
    cy.get('#library').should(($libraryHeaderDom) => {
      const { top, bottom } = $libraryHeaderDom[0].getBoundingClientRect()
      const wh = Cypress.config('viewportHeight')

      expect(top, 'top edge').to.be.lessThan(wh)
      expect(bottom, 'bottom edge').to.be.greaterThan(0)
    })
  })
})

describe('User flow 1b: Accessing and using the nav-bar (desktop) to navigate across the page', () => {
  it('User reach the "Library" and clicking redirects the user to the library section of the page, where the string "Library" is visible on the screen', () => {
    cy.viewport(1024, 800)
    cy.visit('/')
    cy.wait(slideAnimationDuration)

    cy.get('[data-cy="link-to-library"]').focus()
    cy.get('[data-cy="link-to-library"]').click()

    cy.hash().should('eq', '#library')
    cy.get('#library').should(($libraryHeaderDom) => {
      const { top, bottom } = $libraryHeaderDom[0].getBoundingClientRect()
      const wh = Cypress.config('viewportHeight')

      expect(top, 'top edge').to.be.lessThan(wh)
      expect(bottom, 'bottom edge').to.be.greaterThan(0)
    })
  })
})

describe('User flow 2: Filling the contact form, expecting some action after hitting the submit button', () => {
  it('Performing submit leaving a blank form-field, name alert with "Name may not be blank"', () => {
    cy.visit('/')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('have.text', 'Name may not be blank')
  })
})
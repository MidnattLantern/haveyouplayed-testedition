/// <reference types="cypress" />

const slideAnimationDuration = 500
const gameCardSlug = 'hollow-knight:-silksong' //use kebab-case and include characters such as :
const genreFilterName = '3D platformer'
const platformFilterName = 'Steam for Windows'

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

  it('Performing submit filling name but leaving rest of the form-field blank, email alert with "Email may not be blank"', () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('not.have.text', 'Name may not be blank')
    cy.get('[data-cy="alert-email"]').should('have.text', 'Email may not be blank')
  })

  it('Performing submit filling name and email but leaving rest of the form-field blank, phone alert with "Phone may not be blank"', () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')
    cy.get('[name="email"]').type('alice@temail.io')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('not.have.text', 'Name may not be blank')
    cy.get('[data-cy="alert-email"]').should('not.have.text', 'Email may not be blank')
    cy.get('[data-cy="alert-phone"]').should('have.text', 'Phone may not be blank')
  })

  it(`Performing submit filling name, email and phone with +46 at the beginning but leaving rest of the form-field blank, phone alert with "If you're trying to include your country code, please replace it with a 0"`, () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')
    cy.get('[name="email"]').type('alice@temail.io')
    cy.get('[name="phone"]').type('+46234567890')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('not.have.text', 'Name may not be blank')
    cy.get('[data-cy="alert-email"]').should('not.have.text', 'Email may not be blank')
    cy.get('[data-cy="alert-phone"]').should('have.text', "If you're trying to include your country code, please replace it with a 0")
  })

  it('Performing submit filling name, email and phone with 0 at the beginning but leaving rest of the form-field blank, subject alert with "Subject may not be blank"', () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')
    cy.get('[name="email"]').type('alice@temail.io')
    cy.get('[name="phone"]').type('1234567890')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('not.have.text', 'Name may not be blank')
    cy.get('[data-cy="alert-email"]').should('not.have.text', 'Email may not be blank')
    cy.get('[data-cy="alert-phone"]').should('not.have.text', "Phone may not be blank")
    cy.get('[data-cy="alert-subject"]').should('have.text', "Subject may not be blank")
  })

  it('Performing submit filling name, email, phone with 0 at the beginning, subject but leaving message blank, subject alert with "Message may not be blank"', () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')
    cy.get('[name="email"]').type('alice@temail.io')
    cy.get('[name="phone"]').type('1234567890')
    cy.get('[name="subject"]').type('Metacritic')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('not.have.text', 'Name may not be blank')
    cy.get('[data-cy="alert-email"]').should('not.have.text', 'Email may not be blank')
    cy.get('[data-cy="alert-phone"]').should('not.have.text', "Phone may not be blank")
    cy.get('[data-cy="alert-subject"]').should('not.have.text', "Subject may not be blank")
    cy.get('[data-cy="alert-message"]').should('have.text', "Message may not be blank")
  })

  it('Performing submit filling name, email, phone with 0 at the beginning, subject and message', () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')
    cy.get('[name="email"]').type('alice@temail.io')
    cy.get('[name="phone"]').type('1234567890')
    cy.get('[name="subject"]').type('Metacritic')
    cy.get('[name="message"]').type('Nice website, have you visited Metacritic?')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="thank-you-span"]').should('have.text', 'Thank you for your message!')
  })
})

describe('User flow 3: Expanding/ closing & favoring a game card', () => {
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

describe('User flow 4: Filtering the library', () => {
  it(`User expands the filter dropdown, checks the box for "${genreFilterName}", clicks the first game card from the list, which has "${genreFilterName}" underneath "Genre(s)"`, () => {

    cy.visit('/')

    cy.get('[data-cy="filter-dropdown-btn"]').click()
    // cy.get(`[data-cy="filter-${genreFilterName}"]`).click()
    cy.get(`[name="${genreFilterName}"]`).click()

    cy.get('[data-cy-array="toggle-read-more"]').eq(0).click()

    cy.get('[data-cy-array="game-card"]').eq(0).within(() => {
      cy.contains('[data-cy="genre-list"] li', genreFilterName, { matchCase: false}).should('be.visible')
    })
  })

  it(`User expands the filter dropdown, checks the box for "${platformFilterName}", clicks the first game card from the list, which has "${platformFilterName}" underneath "Platform(s)"`, () => {

    cy.visit('/')

    cy.get('[data-cy="filter-dropdown-btn"]').click()
    // cy.get(`[data-cy="filter-${platformFilterName}"]`).click()
    cy.get(`[name="${platformFilterName}"]`).click()

    cy.get('[data-cy-array="toggle-read-more"]').eq(0).click()

    cy.get('[data-cy-array="game-card"]').eq(0).within(() => {
      cy.contains('[data-cy="platform-list"] li', platformFilterName, { matchCase: false}).should('be.visible')
    })
  })
})
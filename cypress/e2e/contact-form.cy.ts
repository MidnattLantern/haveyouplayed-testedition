/// <reference types="cypress" />

describe('User flow 2: Filling the contact form, expecting some action after hitting the submit button', () => {
  it('Performing submit, leaving all fields blank alert all the fields', () => {
    cy.visit('/')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('have.text', 'Name may not be blank')
    cy.get('[data-cy="alert-email"]').should('have.text', 'Email may not be blank')
    cy.get('[data-cy="alert-phone"]').should('have.text', "Phone may not be blank")
    cy.get('[data-cy="alert-subject"]').should('have.text', "Subject may not be blank")
    cy.get('[data-cy="alert-message"]').should('have.text', "Message may not be blank")
  })

  it('Performing submit, filling name, leaving the rest blank alert all the fields but name', () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('not.have.text', 'Name may not be blank')
    cy.get('[data-cy="alert-email"]').should('have.text', 'Email may not be blank')
    cy.get('[data-cy="alert-phone"]').should('have.text', "Phone may not be blank")
    cy.get('[data-cy="alert-subject"]').should('have.text', "Subject may not be blank")
    cy.get('[data-cy="alert-message"]').should('have.text', "Message may not be blank")
  })

  it('Performing submit, filling name and an invalid email, leaving the rest blank alert all the fields but name, email alert with "Email is invalid"', () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')
    cy.get('[name="email"]').type('alice@temailio')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('not.have.text', 'Name may not be blank')
    cy.get('[data-cy="alert-email"]').should('have.text', 'Email is invalid')
    cy.get('[data-cy="alert-phone"]').should('have.text', "Phone may not be blank")
    cy.get('[data-cy="alert-subject"]').should('have.text', "Subject may not be blank")
    cy.get('[data-cy="alert-message"]').should('have.text', "Message may not be blank")
  })

  it('Performing submit, filling name and email, leaving the rest blank alert all the fields but name and email', () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')
    cy.get('[name="email"]').type('alice@temail.io')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('not.have.text', 'Name may not be blank')
    cy.get('[data-cy="alert-email"]').should('not.have.text', 'Email may not be blank')
    cy.get('[data-cy="alert-phone"]').should('have.text', "Phone may not be blank")
    cy.get('[data-cy="alert-subject"]').should('have.text', "Subject may not be blank")
    cy.get('[data-cy="alert-message"]').should('have.text', "Message may not be blank")
  })

  it(`Performing submit, filling name, email and phone with +46 at the start, leaving the rest blank alert all the fields but name and email, phone alert with "If you're trying to include your country code, please replace it with a 0"`, () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')
    cy.get('[name="email"]').type('alice@temail.io')
    cy.get('[name="phone"]').type('+46234567890')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('not.have.text', 'Name may not be blank')
    cy.get('[data-cy="alert-email"]').should('not.have.text', 'Email may not be blank')
    cy.get('[data-cy="alert-phone"]').should('have.text', "If you're trying to include your country code, please replace it with a 0")
    cy.get('[data-cy="alert-subject"]').should('have.text', "Subject may not be blank")
    cy.get('[data-cy="alert-message"]').should('have.text', "Message may not be blank")
  })

  it('Performing submit, filling name, email and phone with 0 at the start, leaving the rest blank alert all the fields but name, email and phone', () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')
    cy.get('[name="email"]').type('alice@temail.io')
    cy.get('[name="phone"]').type('0123456789')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('not.have.text', 'Name may not be blank')
    cy.get('[data-cy="alert-email"]').should('not.have.text', 'Email may not be blank')
    cy.get('[data-cy="alert-phone"]').should('not.have.text', "Phone may not be blank")
    cy.get('[data-cy="alert-subject"]').should('have.text', "Subject may not be blank")
    cy.get('[data-cy="alert-message"]').should('have.text', "Message may not be blank")
  })

  it('Performing submit, filling name, email, phone with 0 at the start and subject, leaving the message blank alert the message field', () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')
    cy.get('[name="email"]').type('alice@temail.io')
    cy.get('[name="phone"]').type('0123456789')
    cy.get('[name="subject"]').type('Metacritic')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="alert-name"]').should('not.have.text', 'Name may not be blank')
    cy.get('[data-cy="alert-email"]').should('not.have.text', 'Email may not be blank')
    cy.get('[data-cy="alert-phone"]').should('not.have.text', "Phone may not be blank")
    cy.get('[data-cy="alert-subject"]').should('not.have.text', "Subject may not be blank")
    cy.get('[data-cy="alert-message"]').should('have.text', "Message may not be blank")
  })

  it('Performing submit filling name, email, phone with 0 at the beginning, subject and message, a thank you message appears', () => {
    cy.visit('/')

    cy.get('[name="name"]').type('Alice')
    cy.get('[name="email"]').type('alice@temail.io')
    cy.get('[name="phone"]').type('0123456789')
    cy.get('[name="subject"]').type('Metacritic')
    cy.get('[name="message"]').type('Nice website, have you visited Metacritic?')

    cy.get('[type="submit"]').click()

    cy.get('[data-cy="thank-you-span"]').should('have.text', 'Thank you for your message!')
  })
})
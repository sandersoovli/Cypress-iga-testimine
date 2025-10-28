// cypress/e2e/orangehrm.cy.js
describe('OrangeHRM Login Test', () => {

  beforeEach(() => {
    // Ava login leht enne iga testi
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  })

  it('Kontrollib login lehe elemente', () => {
    cy.get('input[name="username"]').should('be.visible')
    cy.get('input[name="password"]').should('be.visible')
    cy.get('button[type="submit"]').should('be.visible')
  })

  it('Peaks logima sisse demo kasutajaga', () => {
    cy.login('Admin', 'admin123')  // Custom command
    cy.url().should('include', '/dashboard')
    cy.get('h6.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module')
      .should('contain.text', 'Dashboard')
  })

  it('Peaks kuvama veateate vale parooli korral', () => {
    cy.login('Admin', 'valeParool')  // Custom command vale parooliga
    cy.get('.oxd-alert-content-text').should('contain.text', 'Invalid credentials')
  })

})

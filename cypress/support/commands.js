// cypress/support/commands.js

Cypress.Commands.add('login', (username, password) => {
  cy.get('#login2').click();
  cy.get('#logInModalLabel').should('be.visible');
  cy.get('#loginusername').clear().type(username, { delay: 100 });
  cy.get('#loginpassword').clear().type(password, { delay: 100 });
  cy.contains('button', 'Log in').click();

  cy.get('#nameofuser', { timeout: 8000 })
    .should('be.visible')
    .and('contain', username.substring(0, 6));
});
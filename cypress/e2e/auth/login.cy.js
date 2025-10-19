describe('User Login Flow', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should log in successfully with valid credentials', () => {
    const username = Cypress.env('username');
    const password = Cypress.env('password');

    // open login modal
    cy.get('#login2', { timeout: 8000 }).should('be.visible').click();

    // enter valid credentials
    cy.get('#logInModalLabel', { timeout: 8000 }).should('be.visible');
    cy.get('#loginusername').should('be.visible').clear().type(username, { delay: 100 });
    cy.get('#loginpassword').should('be.visible').clear().type(password, { delay: 100 });
    cy.wait(4000);

    cy.contains('button', 'Log in').click();
    cy.wait(4000);

    // verify login success
    cy.get('#nameofuser', { timeout: 10000 })
      .should('be.visible')
      .and('contain', username.substring(0, 6));
  });

  it('should show an error for wrong password', () => {
    const username = Cypress.env('username');
    const wrongPassword = 'Wrong@123';

    // open login modal and enter invalid credentials
    cy.get('#login2').should('be.visible').click();
    cy.get('#logInModalLabel').should('be.visible');
    cy.get('#loginusername').type(username, { delay: 100 });
    cy.get('#loginpassword').type(wrongPassword, { delay: 100 });
    cy.wait(4000);

    cy.contains('button', 'Log in').click();
    cy.wait(3000);

    // verify wrong password alert
    cy.on('window:alert', (txt) => {
      expect(txt).to.equal('Wrong password.');
    });
  });

  it('should show an alert when trying to log in with empty fields', () => {
    // open login modal and submit empty form
    cy.get('#login2').should('be.visible').click();
    cy.get('#logInModalLabel').should('be.visible');
    cy.wait(3000);

    cy.contains('button', 'Log in').click();

    // verify validation alert
    cy.on('window:alert', (txt) => {
      expect(txt).to.include('Please fill out Username and Password');
    });
  });
});
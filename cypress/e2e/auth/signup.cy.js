describe('User Sign-Up Flow', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should allow a new user to sign up successfully', () => {
    const username = `talonone_${Date.now()}`;
    const password = 'Pass@123';

    // open sign-up modal
    cy.get('a[data-target="#signInModal"]', { timeout: 8000 }).should('be.visible').click();

    // fill credentials and submit
    cy.get('h5#signInModalLabel', { timeout: 8000 })
      .should('be.visible')
      .and('have.text', 'Sign up');

    cy.get('input#sign-username').should('be.visible').clear().type(username, { delay: 100 });
    cy.get('input#sign-password').should('be.visible').clear().type(password, { delay: 100 });
    cy.wait(4000);

    cy.contains('button', 'Sign up').click();
    cy.wait(3000);

    // verify success alert
    cy.on('window:alert', (txt) => {
      expect(txt).to.equal('Sign up successful.');
    });
  });

  it('should show an error when signing up with an existing username', () => {
    const username = Cypress.env('username');
    const password = 'Pass@123';

    // open sign-up modal
    cy.get('a[data-target="#signInModal"]').should('be.visible').click();

    // enter existing credentials
    cy.get('h5#signInModalLabel').should('be.visible');
    cy.get('#sign-username').type(username, { delay: 100 });
    cy.get('#sign-password').type(password, { delay: 100 });
    cy.wait(4000);

    cy.contains('button', 'Sign up').click();
    cy.wait(3000);

    // verify duplicate user alert
    cy.on('window:alert', (txt) => {
      expect(txt).to.equal('This user already exist.');
    });
  });
});
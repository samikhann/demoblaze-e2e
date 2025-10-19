  describe('Purchase Flow - Add Laptop to Cart and Checkout', () => {
    const username = Cypress.env('username');
    const password = Cypress.env('password');
    const cardNumber = Cypress.env('cardNumber');
    const cardName = Cypress.env('cardName');
    const cardMonth = Cypress.env('cardMonth');
    const cardYear = Cypress.env('cardYear');
  
    beforeEach(() => {
      cy.visit('/');
      cy.login(username, password); // login before each test
    });
  
    it('should add a laptop to the cart and complete purchase', () => {
      // open laptops category and select product
      cy.get('a#nava', { timeout: 8000 }).should('be.visible');
      cy.contains('a', 'Laptops').click();
      cy.get('.card-title', { timeout: 10000 }).should('contain', 'Sony vaio i5');
  
      cy.contains('a', 'Sony vaio i5').click();
      cy.get('.name', { timeout: 8000 }).should('contain', 'Sony vaio i5');
  
      // add to cart
      cy.wait(4000);
      cy.contains('a', 'Add to cart').should('be.visible').click();
      cy.wait(4000);
      cy.on('window:alert', (txt) => {
        expect(txt).to.include('Product added');
      });
  
      // open cart and verify product
      cy.contains('a', 'Cart').click();
      cy.url().should('include', 'cart.html');
      cy.get('.success', { timeout: 10000 }).should('contain', 'Sony vaio i5');
  
      // place order
      cy.contains('button', 'Place Order').click();
      cy.get('#name').type(cardName);
      cy.get('#country').type('Germany');
      cy.get('#city').type('Berlin');
      cy.get('#card').type(cardNumber);
      cy.get('#month').type(cardMonth);
      cy.get('#year').type(cardYear);
  
      cy.wait(4000);
      cy.contains('button', 'Purchase').click();
      cy.wait(4000);
  
      // verify confirmation
      cy.get('.sweet-alert', { timeout: 8000 }).should('contain', 'Thank you for your purchase!');
      cy.contains('button', 'OK').click();
      cy.url().should('eq', 'https://www.demoblaze.com/index.html');
    });
  });
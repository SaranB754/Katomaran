Cypress.Commands.add('openLoginPage', () => {
  cy.visit('/login');
  cy.get('#email', { timeout: 20000 }).should('be.visible');
});

Cypress.Commands.add('submitLoginEmail', (email) => {
  cy.get('#email').clear();

  if (email) {
    cy.get('#email').type(email, { delay: 30 });
  }

  cy.contains('button', 'Continue').click({ force: true });
});

Cypress.Commands.add('proceedToPasswordStep', (email) => {
  cy.submitLoginEmail(email);
  cy.get('#password', { timeout: 15000 }).should('be.visible');
});

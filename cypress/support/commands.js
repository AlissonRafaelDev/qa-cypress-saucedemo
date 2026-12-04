// Seletor por atributo de teste (data-test é o equivalente ao data-cy neste sistema)
Cypress.Commands.add('getByTest', (valor) => {
  return cy.get(`[data-test="${valor}"]`);
});

// Login via interface, com cache de sessão (evita refazer login a cada teste)
Cypress.Commands.add('login', (usuario = 'standard_user', senha = 'secret_sauce') => {
  cy.session([usuario, senha], () => {
    cy.visit('/');
    cy.get('#user-name').type(usuario);
    cy.get('#password').type(senha, { log: false });
    cy.get('#login-button').click();
    cy.location('pathname').should('eq', '/inventory.html');
  });
});

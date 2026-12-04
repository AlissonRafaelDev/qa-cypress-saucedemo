/// <reference types="cypress" />

describe('Funcionalidade: Login', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  context('Cenários de sucesso', () => {
    it('CT01 - Deve autenticar com credenciais válidas e acessar a listagem de produtos', () => {
      cy.get('#user-name').type('standard_user');
      cy.get('#password').type('secret_sauce');
      cy.get('#login-button').click();

      cy.location('pathname').should('eq', '/inventory.html');
      cy.getByTest('title').should('have.text', 'Products');
      cy.get('.inventory_item').should('have.length.greaterThan', 0);
    });

    it('CT02 - Deve encerrar a sessão ao fazer logout e voltar para a tela de login', () => {
      cy.login();
      cy.visit('/inventory.html');

      cy.get('#react-burger-menu-btn').click();
      cy.get('#logout_sidebar_link').should('be.visible').click();

      cy.location('pathname').should('eq', '/');
      cy.get('#login-button').should('be.visible');
    });
  });

  context('Cenários de erro', () => {
    it('CT03 - Não deve autenticar com senha inválida', () => {
      cy.get('#user-name').type('standard_user');
      cy.get('#password').type('senha_errada');
      cy.get('#login-button').click();

      cy.getByTest('error')
        .should('be.visible')
        .and('contain.text', 'Username and password do not match any user in this service');
      cy.location('pathname').should('eq', '/');
    });

    it('CT04 - Não deve autenticar um usuário bloqueado', () => {
      cy.get('#user-name').type('locked_out_user');
      cy.get('#password').type('secret_sauce');
      cy.get('#login-button').click();

      cy.getByTest('error')
        .should('be.visible')
        .and('contain.text', 'Sorry, this user has been locked out.');
      cy.location('pathname').should('eq', '/');
    });

    it('CT05 - Deve exigir o usuário quando o campo estiver vazio', () => {
      cy.get('#password').type('secret_sauce');
      cy.get('#login-button').click();

      cy.getByTest('error')
        .should('be.visible')
        .and('contain.text', 'Username is required');
    });

    it('CT06 - Deve exigir a senha quando o campo estiver vazio', () => {
      cy.get('#user-name').type('standard_user');
      cy.get('#login-button').click();

      cy.getByTest('error')
        .should('be.visible')
        .and('contain.text', 'Password is required');
    });

    it('CT07 - Deve bloquear o acesso direto à listagem sem estar autenticado', () => {
      cy.clearAllCookies();
      cy.visit('/inventory.html', { failOnStatusCode: false });

      cy.location('pathname').should('eq', '/');
      cy.getByTest('error')
        .should('be.visible')
        .and('contain.text', "You can only access '/inventory.html' when you are logged in");
    });
  });
});

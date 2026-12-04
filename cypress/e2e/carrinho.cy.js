/// <reference types="cypress" />

describe('Funcionalidade: Carrinho de Compras', () => {
  const mochila = 'sauce-labs-backpack';
  const camiseta = 'sauce-labs-bolt-t-shirt';

  beforeEach(() => {
    cy.login();
    cy.visit('/inventory.html');
  });

  context('Adicionar produtos', () => {
    it('CT08 - Deve adicionar um produto e exibir o contador do carrinho com 1', () => {
      cy.getByTest(`add-to-cart-${mochila}`).click();

      cy.get('.shopping_cart_badge').should('have.text', '1');
      cy.getByTest(`remove-${mochila}`).should('be.visible');
    });

    it('CT09 - Deve adicionar dois produtos e listá-los na página do carrinho', () => {
      cy.getByTest(`add-to-cart-${mochila}`).click();
      cy.getByTest(`add-to-cart-${camiseta}`).click();
      cy.get('.shopping_cart_badge').should('have.text', '2');

      cy.get('.shopping_cart_link').click();

      cy.location('pathname').should('eq', '/cart.html');
      cy.get('.cart_item').should('have.length', 2);
      cy.get('.inventory_item_name').should('contain.text', 'Sauce Labs Backpack');
      cy.get('.inventory_item_name').should('contain.text', 'Sauce Labs Bolt T-Shirt');
    });
  });

  context('Remover produtos', () => {
    it('CT10 - Deve remover o produto na listagem e ocultar o contador', () => {
      cy.getByTest(`add-to-cart-${mochila}`).click();
      cy.get('.shopping_cart_badge').should('have.text', '1');

      cy.getByTest(`remove-${mochila}`).click();

      cy.get('.shopping_cart_badge').should('not.exist');
      cy.getByTest(`add-to-cart-${mochila}`).should('be.visible');
    });

    it('CT11 - Deve remover o produto dentro da página do carrinho', () => {
      cy.getByTest(`add-to-cart-${mochila}`).click();
      cy.get('.shopping_cart_link').click();
      cy.get('.cart_item').should('have.length', 1);

      cy.getByTest(`remove-${mochila}`).click();

      cy.get('.cart_item').should('not.exist');
      cy.get('.shopping_cart_badge').should('not.exist');
    });
  });

  context('Navegação e persistência', () => {
    it('CT12 - Deve manter os itens ao voltar para a listagem com "Continue Shopping"', () => {
      cy.getByTest(`add-to-cart-${mochila}`).click();
      cy.get('.shopping_cart_link').click();

      cy.getByTest('continue-shopping').click();

      cy.location('pathname').should('eq', '/inventory.html');
      cy.get('.shopping_cart_badge').should('have.text', '1');
      cy.getByTest(`remove-${mochila}`).should('be.visible');
    });

    it('CT13 - Deve seguir para o checkout ao clicar em "Checkout" com item no carrinho', () => {
      cy.getByTest(`add-to-cart-${mochila}`).click();
      cy.get('.shopping_cart_link').click();

      cy.getByTest('checkout').click();

      cy.location('pathname').should('eq', '/checkout-step-one.html');
      cy.getByTest('title').should('have.text', 'Checkout: Your Information');
    });
  });
});

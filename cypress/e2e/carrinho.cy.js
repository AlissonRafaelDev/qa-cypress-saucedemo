/// <reference types="cypress" />

describe('Funcionalidade: Carrinho de Compras', () => {
  // Pega o produto pela posição na listagem (independe do nome)
  const item = (indice) => cy.get('.inventory_item').eq(indice);

  beforeEach(() => {
    cy.login();
  });

  context('Adicionar produtos', () => {
    it('CT08 - Deve adicionar um produto e exibir o contador do carrinho com 1', () => {
      item(0).find('button').click();

      cy.get('.shopping_cart_badge').should('have.text', '1');
      item(0).find('button').should('contain.text', 'Remove');
    });

    it('CT09 - Deve adicionar dois produtos e listá-los na página do carrinho', () => {
      item(0).find('.inventory_item_name').invoke('text').then((nome) => {
        cy.wrap(nome).as('nome1');
      });
      item(1).find('.inventory_item_name').invoke('text').then((nome) => {
        cy.wrap(nome).as('nome2');
      });

      item(0).find('button').click();
      item(1).find('button').click();
      cy.get('.shopping_cart_badge').should('have.text', '2');

      cy.get('.shopping_cart_link').click();

      cy.location('pathname').should('eq', '/cart.html');
      cy.get('.cart_item').should('have.length', 2);
      cy.get('@nome1').then((nome) => {
        cy.get('.cart_item').should('contain.text', nome);
      });
      cy.get('@nome2').then((nome) => {
        cy.get('.cart_item').should('contain.text', nome);
      });
    });
  });

  context('Remover produtos', () => {
    it('CT10 - Deve remover o produto na listagem e ocultar o contador', () => {
      item(0).find('button').click();
      cy.get('.shopping_cart_badge').should('have.text', '1');

      item(0).find('button').click();

      cy.get('.shopping_cart_badge').should('not.exist');
      item(0).find('button').should('contain.text', 'Add to cart');
    });

    it('CT11 - Deve remover o produto dentro da página do carrinho', () => {
      item(0).find('button').click();
      cy.get('.shopping_cart_link').click();
      cy.get('.cart_item').should('have.length', 1);

      cy.get('.cart_item').find('button').click();

      cy.get('.cart_item').should('not.exist');
      cy.get('.shopping_cart_badge').should('not.exist');
    });
  });

  context('Navegação e persistência', () => {
    it('CT12 - Deve manter os itens ao voltar para a listagem com "Continue Shopping"', () => {
      item(0).find('button').click();
      cy.get('.shopping_cart_link').click();

      cy.contains('button', 'Continue Shopping').click();

      cy.location('pathname').should('eq', '/inventory.html');
      cy.get('.shopping_cart_badge').should('have.text', '1');
      item(0).find('button').should('contain.text', 'Remove');
    });

    it('CT13 - Deve seguir para o checkout ao clicar em "Checkout" com item no carrinho', () => {
      item(0).find('button').click();
      cy.get('.shopping_cart_link').click();

      cy.contains('button', 'Checkout').click();

      cy.location('pathname').should('eq', '/checkout-step-one.html');
      cy.getByTest('title').should('have.text', 'Checkout: Your Information');
    });
  });
});
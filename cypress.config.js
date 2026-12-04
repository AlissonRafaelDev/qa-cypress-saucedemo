const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    defaultCommandTimeout: 8000, // retry nativo dos comandos/asserções
    video: false,
    viewportWidth: 1280,
    viewportHeight: 720,
  },
});

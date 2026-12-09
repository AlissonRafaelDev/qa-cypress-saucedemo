# 🧪 Automação de Testes E2E com Cypress — Sauce Demo

Projeto da disciplina de **Qualidade de Software (QA)** — Sistemas para Internet.

**Autor:** Alisson Rafael
*(Projeto iniciado em dupla e finalizado individualmente.)*

---

## 1. Sistema alvo

| Item | Descrição |
|------|-----------|
| **Sistema** | Sauce Demo — e-commerce de demonstração criado para prática de automação de testes |
| **URL** | https://www.saucedemo.com |
| **Credenciais públicas** | usuário `standard_user` / senha `secret_sauce` (e `locked_out_user` para usuário bloqueado) |

**Por que este sistema?** É público, estável, não exige cadastro e possui fluxos reais de e-commerce (autenticação, catálogo, carrinho e checkout), além de `id` e atributos `data-test` nos elementos, o que favorece um mapeamento de seletores resiliente.

## 2. Tecnologias e decisões do projeto

- **Cypress** (E2E) com a estrutura nativa do **Mocha** (`describe`, `context`, `it`). Sem Cucumber/Gherkin.
- **Zero esperas fixas:** nenhum `cy.wait(<tempo>)`. Toda sincronização usa o *retry* nativo do Cypress com asserções (`should`) e `defaultCommandTimeout` configurado.
- **Seletores resilientes:** priorização de `id`, atributos de teste (`data-test`, equivalente ao `data-cy` neste sistema, via o comando customizado `cy.getByTest`) e classes específicas. No carrinho, os produtos são localizados pela posição na listagem, sem depender do nome.
- **Comandos customizados** (`cypress/support/commands.js`): `cy.getByTest()` e `cy.login()` (autentica pela interface e termina na listagem de produtos).

## 3. Regras de negócio levantadas

### Funcionalidade 1 — Login
| ID | Regra de negócio |
|----|------------------|
| RN01 | O usuário só acessa a listagem de produtos (`/inventory.html`) com usuário e senha válidos. |
| RN02 | Credenciais inválidas devem exibir mensagem de erro e manter o usuário na tela de login. |
| RN03 | Usuários bloqueados (`locked_out_user`) não podem se autenticar e recebem mensagem específica. |
| RN04 | Os campos usuário e senha são obrigatórios, com mensagem de erro própria para cada um. |
| RN05 | O usuário autenticado pode encerrar a sessão (logout) e retorna à tela de login. |
| RN06 | A mensagem de erro de login pode ser fechada pelo usuário. |

### Funcionalidade 2 — Carrinho de Compras
| ID | Regra de negócio |
|----|------------------|
| RN07 | Ao adicionar um produto, o ícone do carrinho exibe a quantidade de itens e o botão muda para "Remove". |
| RN08 | É possível adicionar vários produtos, e todos devem aparecer na página do carrinho. |
| RN09 | O usuário pode remover itens tanto na listagem quanto na página do carrinho; sem itens, o contador desaparece. |
| RN10 | Os itens do carrinho são mantidos ao navegar entre carrinho e listagem. |
| RN11 | Com itens no carrinho, o usuário pode avançar para o checkout. |

## 4. Casos de teste

### Login (`cypress/e2e/login.cy.js`)
| ID | Regra | O que é testado | Resultado esperado |
|----|-------|-----------------|--------------------|
| CT01 | RN01 | Login com `standard_user` / `secret_sauce` | Redireciona para `/inventory.html`, título "Products" e produtos listados |
| CT02 | RN05 | Logout pelo menu lateral | Volta para `/` e exibe o botão de login |
| CT03 | RN02 | Login com senha inválida | Mensagem "Username and password do not match any user in this service"; permanece em `/` |
| CT04 | RN03 | Login com `locked_out_user` | Mensagem "Sorry, this user has been locked out."; permanece em `/` |
| CT05 | RN04 | Login sem informar usuário | Mensagem "Username is required" |
| CT06 | RN04 | Login sem informar senha | Mensagem "Password is required" |
| CT07 | RN06 | Clicar no botão de fechar da mensagem de erro | A mensagem de erro desaparece |

### Carrinho (`cypress/e2e/carrinho.cy.js`)
| ID | Regra | O que é testado | Resultado esperado |
|----|-------|-----------------|--------------------|
| CT08 | RN07 | Adicionar um produto | Contador com "1" e botão muda para "Remove" |
| CT09 | RN08 | Adicionar dois produtos e abrir o carrinho | Contador "2", página `/cart.html` com 2 itens corretos |
| CT10 | RN09 | Remover produto pela listagem | Contador some e botão volta para "Add to cart" |
| CT11 | RN09 | Remover produto dentro do carrinho | Item desaparece e contador some |
| CT12 | RN10 | "Continue Shopping" com item no carrinho | Volta para a listagem, contador "1" mantido |
| CT13 | RN11 | Clicar em "Checkout" | Redireciona para `/checkout-step-one.html` com título "Checkout: Your Information" |

**Total: 13 testes (7 de Login + 6 de Carrinho).**

## 5. Como rodar o projeto localmente

**Pré-requisitos:** [Node.js](https://nodejs.org/) (versão LTS) e Git.

```bash
# 1. Clonar o repositório
git clone https://github.com/AlissonRafaelDev/qa-cypress-saucedemo.git
cd qa-cypress-saucedemo

# 2. Instalar as dependências
npm install

# 3a. Abrir o Cypress com interface gráfica
npm run cy:open

# 3b. Ou executar todos os testes em modo headless
npm run cy:run
```

Para escolher o navegador (ex.: Chrome ou Edge):
```bash
npx cypress run --browser chrome
npx cypress run --browser edge
```

Para rodar apenas uma funcionalidade:
```bash
npx cypress run --spec "cypress/e2e/login.cy.js"
npx cypress run --spec "cypress/e2e/carrinho.cy.js"
```

## 6. Estrutura do projeto

```
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js
│   │   └── carrinho.cy.js
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
└── README.md
```
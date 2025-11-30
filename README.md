# Vivaro Joias - Site Comercial Front-End

Este é um projeto de desenvolvimento Front-End para a criação de um site comercial de joias, seguindo o escopo definido no Memorial Descritivo do curso de Desenvolvimento de Aplicação Web Front-End. O objetivo é proporcionar uma experiência prática na criação de uma plataforma de e-commerce completa e funcional.

## Descrição do Projeto

O "Vivaro Joias" é um site comercial fictício dedicado à venda de joias e acessórios. A plataforma permite aos usuários navegar por diferentes categorias de produtos (anéis, pulseiras, brincos, colares, relógios), visualizar detalhes de cada item, adicioná-los a um carrinho de compras e finalizar a compra através de um processo de checkout simplificado. O design busca ser elegante e responsivo, proporcionando uma experiência de usuário agradável em diversas telas.

## Tecnologias Utilizadas

*   **HTML5:** Estrutura semântica para o conteúdo.
*   **CSS3:** Estilização com foco em design responsivo e acessibilidade.
*   **JavaScript (ES6+):** Lógica de interatividade e manipulação de dados.
*   **Vue.js 3:** Framework reativo para construção da interface do usuário.
*   **Vue Router:** Gerenciamento de rotas e navegação entre as páginas.
*   **Vite:** Ferramenta de build rápida para desenvolvimento.
*   **Lucide Vue Next:** Biblioteca de ícones para elementos visuais.
*   **Gerenciamento de Estado Simplificado:** Utilização de `reactive` do Vue para o carrinho de compras.

## Páginas Implementadas

*   **Página Inicial (Home):** Exibição de categorias de produtos em destaque.
*   **Páginas de Categoria:** (Anéis, Pulseiras, Brincos, Colares, Relógios) - Catálogo de produtos com imagens, descrições e botões "Adicionar ao Carrinho".
*   **Página de Contato:** Formulário para envio de dúvidas/solicitações.
*   **Página "Sobre Nós":** Informações institucionais da empresa.
*   **Página do Carrinho:** Exibição dos itens selecionados, quantidade, valor total e opções para finalizar a compra.
*   **Página de Checkout:** Formulário para dados do cliente e simulação de finalização do pedido.

## Configuração do Projeto

Para configurar e rodar o projeto localmente, siga os passos abaixo:

### Pré-requisitos

Certifique-se de ter o [Node.js](https://nodejs.org/en/) (versão 20.19.0 ou superior) e o [npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm) instalados em sua máquina.

### Instalação

1.  **Clone o repositório:**
    ```bash
    git clone [URL_DO_SEU_REPOSITORIO]
    cd vivaro_joias
    ```
2.  **Instale as dependências:**
    ```bash
    npm install
    ```

### Execução Local

Para iniciar o servidor de desenvolvimento com hot-reload, execute:

```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173` (ou outra porta disponível).

### Compilação para Produção

Para compilar e minificar o projeto para produção:

```bash
npm run build
```

Os arquivos compilados serão gerados na pasta `dist/`.

### Linting com ESLint

Para verificar e corrigir problemas de linting:

```bash
npm run lint
```

## Integrantes do Grupo

*   [Lucas Teixeira ]
*   [Rebekah Fernades]
*   [Carlos Geovanne]
*  

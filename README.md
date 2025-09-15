# API Exemplo — Programação Web II (UNCISAL)

Este repositório contém uma API de exemplo desenvolvida para a disciplina Programação Web II do curso de Sistemas para Internet da UNCISAL. O objetivo do trabalho foi montar uma API simples usando `json-server` que gerencie duas coleções relacionadas: `categories` e `products`.

## O que foi implementado

- Coleções: `categories` e `products` no arquivo `db.json`.
- Operações CRUD para ambas as coleções (com validações implementadas nos middlewares).
- Paginação, ordenação e busca nas listagens (mapeadas por um middleware para os parâmetros do json-server).
- Validações na criação e edição dos recursos.

## Arquitetura e principais arquivos

- `db.json` — banco de dados em JSON com as coleções `categories` e `products`.
- `routes.json` — para o mapeamento das minhas rotas personalizadas.
- `middlewares.js` — componente principal de lógica aplicada às requisições:
  - Intercepta POST/PUT para validar payloads (ex.: presença de campos, unicidade).
  - Adiciona campos automáticos como `created_at` e `resource` em `products`.
  - Estabelece os query params disponíveis para os GET ALL.
  - Implementa handlers para retorno de erros apropriados (400, 409) conforme validações.
- `helpers.js` — funções utilitárias usadas pelos middlewares.
- `curls.txt` — exemplos organizados em cURL cobrindo as especificações.

## Instalação/Execução

Caso prefira instalar, você pode fazer a instalação dos módulos pelo npm, e depois rodar simplesmente o comando start.

```bash
npm install
npm start
```

Ou executar diretamente pelo npx:

```bash
npx json-server --watch db.json --routes routes.json --port 3000 --middlewares ./middlewares.js
```

## Endpoints e parâmetros

Base: `http://localhost:3000/api`

### Categorias

- GET /categories
  - Query params:
    - `page` (ex.: 1) — número da página.
    - `limit` (ex.: 10) — itens por página.
    - `orderby` (ex.: `name`) — campo para ordenar.
    - `order` (`asc`|`desc`) — direção.
    - `search` — termo livre para pesquisa.

- GET /categories/:id
  - Retorna a categoria especificada.

 - POST /categories
  - Parâmetros do body:
    - `name` (string, obrigatório) — nome da categoria; deve ser único.
    - `slug` (string, opcional) — slug da categoria (se não informado, é gerado automaticamente a partir do nome).
    - `icon` (string, opcional) — URL ou identificador de ícone associado à categoria.
  - Regras: `name` deve ser único. O middleware adiciona `resource` e o link para `products` da categoria.

- PUT /categories/:id
  - Atualiza os campos um ou mais campos que forem passados, seguindo o mesmo modelo do POST.

- DELETE /categories/:id

### Produtos

- GET /products
  - Query params:
    - `page` (ex.: 1) — número da página.
    - `limit` (ex.: 10) — itens por página.
    - `orderby` (ex.: `name`) — campo para ordenar.
    - `order` (`asc`|`desc`) — direção.
    - `search` — termo livre para pesquisa.

- GET /products/:id
  - Detalhe do produto (mesma observação sobre array vs objeto do `routes.json`).

- GET /categories/:id/products
  - Lista produtos da categoria (aceita `page`, `limit`, `orderby`, `order`, `search`).

- POST /products
  - Parâmetros do body:
    - `name` (string, obrigatório) — nome do produto, deve ser único.
    - `description` (string, obrigatório) — descrição curta do produto.
    - `category` (integer, obrigatório) — id da categoria existente à qual o produto pertence.
    - `price` (number, obrigatório) — preço do produto (float).
    - `slug` (string, opcional) — slug do produto (se não informado, é gerado automaticamente a partir do nome).
    - `image` (string, opcional) — URL ou caminho da imagem.
    - `brand` (string, opcional) — marca do produto.
  - Regras: `category` deve existir e `name` deve ser único. O middleware adiciona `created_at` e `resource`.

- PUT /products/:id
  - Atualiza os campos um ou mais campos que forem passados, seguindo o mesmo modelo do POST.

- DELETE /products/:id

### Como testar rapidamente

Você pode utilizar o arquivo `postman_collection.json` e exportar os exemplos de query para o seu Postman.

# cURLs da API

# --- CATEGORIAS ---
1. Listar categorias (page 1, 5 por página)
curl -i "http://localhost:3000/api/categories?page=1&limit=5"

2. Criar categoria (POST)
curl -i -X POST "http://localhost:3000/api/categories" -H "Content-Type: application/json" -d '{"name": "Videogames"}'

3. Editar categoria (PUT)
curl -i -X PUT "http://localhost:3000/api/categories/2" -H "Content-Type: application/json" -d '{"name":"Vestuário"}'

4. Excluir categoria (DELETE)
curl -i -X DELETE "http://localhost:3000/api/categories/6"


# --- PRODUTOS ---
1. Listar produtos (page 1, 10 por página, ordenar por nome desc)
curl -i "http://localhost:3000/api/products?page=1&limit=10&orderby=name&order=desc"

2. Filtrar produtos por categoria (categoria 1)
curl -i "http://localhost:3000/api/categories/1/products"

3. Detalhe de produto por ID
curl -i "http://localhost:3000/api/products/1"

4. Criar produto válido
curl -i -X POST "http://localhost:3000/api/products" -H "Content-Type: application/json" -d '{"name":"Camiseta Golden State Warrior","description":"Camiseta do time da NBA","category":2,"price":59.99}'

5. Editar produto (atualizar preço)
curl -i -X PUT "http://localhost:3000/api/products/1" -H "Content-Type: application/json" -d '{"price":149.90}'

6. Excluir produto
curl -i -X DELETE "http://localhost:3000/api/products/33"


# --- ADICIONAIS ---

# Busca por texto (em produtos e categorias):
curl -i "http://localhost:3000/api/products?search=smart"
curl -i "http://localhost:3000/api/categories?search=casa"

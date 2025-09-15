module.exports = function (req, res, next) {
  const helpers = require('./helpers');

  if (req.path === '/categories' && req.method === 'POST') {
    const body = req.body || {};
    const name = (body.name || '').trim();

    if (!name) return res.status(400).json({ error: 'O campo "name" é obrigatório' });

    if (helpers.verify_uniqueness(name, 'categories')) {
      return res.status(409).json({ error: 'Já existe uma categoria de mesmo nome.' });
    }

    const next_id = helpers.next_id('categories');
    const icon = (body.icon || '').trim();

    req.body = {
      name,
      slug: body.slug ? helpers.slugify(body.slug) : helpers.slugify(name),
      icon: body.icon || "",
      resource: `http://localhost:3000/api/categories/${next_id}`,
      products: `http://localhost:3000/api/categories/${next_id}/products`
    };
  }

  if (req.path === '/products' && req.method === 'POST') {
    const body = req.body || {};
    const name = (body.name || '').trim();
    const category = parseInt(body.category || 0, 10);
    const description = (body.description || '').trim();

    if (!name) return res.status(400).json({ error: 'O campo "name" é obrigatório' });
    if (!category) return res.status(400).json({ error: 'É preciso definir uma categoria' });
    if (!description) return res.status(400).json({ error: 'O campo "description" é obrigatório' });

    if (helpers.verify_uniqueness(name, 'products')) {
      return res.status(409).json({ error: 'Já existe um produto de mesmo nome.' });
    }

    if (!helpers.verify_category(category)) {
      return res.status(409).json({ error: 'Categoria não encontrada. Insira uma categoria válida.' });
    }

    const next_id = helpers.next_id('products');

    req.body = {
      name,
      description,
      slug: body.slug ? helpers.slugify(body.slug) : helpers.slugify(name),
      image: body.image || "",
      category,
      created_at: new Date().toISOString().slice(0, 19).replace('T', ' '),
      brand: body.brand || "",
      resource: `http://localhost:3000/api/products/${next_id}`
    };
  }

  if (req.path.startsWith('/products/') && req.method === 'PUT') {
    const body = req.body || {};

    const match = req.path.match(/\/products\/(\d+)/);
    if (!match) return res.status(400).json({ error: 'ID do produto inválido.' });

    const id = parseInt(match[1], 10);
    if (id <= 0 || !helpers.verify_product(id)) return res.status(404).json({ error: 'Produto não encontrado.' });

    const name = (body.name || '').trim();
    const category = parseInt(body.category || 0, 10);
    const description = (body.description || '').trim();
    const image = (body.image || '').trim();
    const price = parseFloat(body.price || 0);
    const brand = (body.brand || '').trim();

    if (name && helpers.verify_uniqueness(name, 'products', 'name', id)) {
      return res.status(409).json({ error: 'Já existe um produto de mesmo nome.' });
    }

    if (category && !helpers.verify_category(category)) {
      return res.status(409).json({ error: 'Categoria não encontrada. Insira uma categoria válida.' });
    }

    if (name) req.body.name = name;
    if (category) req.body.category = category;
    if (description) req.body.description = description;
    if (image) req.body.image = image;
    if (price && price > 0) req.body.price = price;
    if (brand) req.body.brand = brand;
  }

  if (req.path.startsWith('/categories/') && req.method === 'PUT') {
    const body = req.body || {};

    const match = req.path.match(/\/categories\/(\d+)/);
    if (!match) return res.status(400).json({ error: 'ID da categoria inválido.' });

    const id = parseInt(match[1], 10);
    if (id <= 0 || !helpers.verify_category(id)) return res.status(404).json({ error: 'Categoria não encontrada.' });

    const name = (body.name || '').trim();
    const slug = (body.slug || '').trim();
    const icon = (body.icon || '').trim();

    if (name && helpers.verify_uniqueness(name, 'categories', 'name', id)) {
      return res.status(409).json({ error: 'Já existe uma categoria de mesmo nome.' });
    }

    if (name) req.body.name = name;
    if (slug) req.body.slug = helpers.slugify(slug);
    if (icon) req.body.icon = icon;
  }

  if ((req.path.includes('/products') || req.path.includes('/categories')) && req.method === 'GET') {
    const page = parseInt(req.query.page || req.query._page, 10) || 1;
    const limit = parseInt(req.query.limit || req.query._limit, 10) || 10;
    const orderby = req.query.orderby || req.query._sort || 'id';
    const order = (req.query.order || req.query._order || 'asc').toLowerCase() === 'desc' ? 'desc' : 'asc';
    const search = req.query.search || '';

    req.query._page = page;
    req.query._limit = limit;
    req.query._sort = orderby;
    req.query._order = order;
    if (search) req.query.q = search;
  }

  next();
}
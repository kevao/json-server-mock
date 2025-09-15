const fs = require('fs');
const path = require('path');

/**
 * Retorna o conteúdo do db.json
 * @returns {object} db.json
 */
function dbjson() {
  const dbjson_path = path.resolve(__dirname, 'db.json');
  const dbjson = JSON.parse(fs.readFileSync(dbjson_path, 'utf8'));
  return dbjson;
}

/**
 * Gera um slug a partir de um nome
 * @param {String} name
 * @returns {String} slug gerado
 */
function slugify(name) {
  const str = String(name || '');
  const normalized = str;
  return normalized
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/--+/g, '-');
}

/**
 * Verifica a unicidade de um campo em um recurso
 * @param {String} string valor a ser verificado
 * @param {String} resource Recurso a ser verificado (categories ou products)
 * @param {String} field Campo a ser verificado (padrão: 'name')
 * @param {Number|null} except ID a ser ignorado na verificação (útil para atualizações)
 * @returns {Boolean} Se o valor já existe no recurso.
 */
function verify_uniqueness(string, resource, field = 'name', except = null) {
  const db = dbjson();
  const exists = db[resource].some(item => String(item[field] || '').toLowerCase() === string.toLowerCase() && item.id !== except);
  return exists;
}

/**
 * Verifica se uma categoria existe
 * @param {*} category_id ID da categoria a ser verificada
 * @returns {Boolean} Se a categoria existe
 */
function verify_category(category_id) {
  const db = dbjson();
  const exists = db['categories'].some(item => Number(item['id'] || 0) === Number(category_id || 0) && Number(category_id || 0) > 0);
  return exists;
}

/**
 * Verifica se uma categoria existe
 * @param {*} product_id ID do produto a ser verificado
 * @returns {Boolean} Se o produto existe
 */
function verify_product(product_id) {
  const db = dbjson();
  const exists = db['products'].some(item => Number(item['id'] || 0) === Number(product_id || 0) && Number(product_id || 0) > 0);
  return exists;
}

/**
 * Retorna o próximo ID disponível para um recurso
 * @param {String} resource Recurso a ser verificado (categories ou products)
 * @returns {Number} Próximo ID disponível
 */
function next_id(resource) {
  const db = dbjson();
  if (!Array.isArray(db[resource]) || db[resource].length === 0) return 1;

  return db[resource].reduce((max, item) => Math.max(max, Number(item.id || 0)), 0) + 1;
}

module.exports = {
  slugify,
  verify_uniqueness,
  verify_category,
  verify_product,
  next_id,
  dbjson
};

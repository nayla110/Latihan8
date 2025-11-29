// models/products.model.js
const db = require('../config/db.config');  // <-- pakai db.config.js

async function getAll() {
  const [rows] = await db.query('SELECT * FROM products');
  return rows;
}

async function getById(id) {
  const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
  return rows[0];
}

async function create(data) {
  const { nama, deskripsi, harga, foto } = data;
  const [result] = await db.query(
    'INSERT INTO products (nama, deskripsi, harga, foto) VALUES (?, ?, ?, ?)',
    [nama, deskripsi, harga, foto]
  );
  return { id: result.insertId, ...data };
}

async function update(id, data) {
  const { nama, deskripsi, harga, foto } = data;
  await db.query(
    'UPDATE products SET nama = ?, deskripsi = ?, harga = ?, foto = ? WHERE id = ?',
    [nama, deskripsi, harga, foto, id]
  );
  return { id, ...data };
}

async function remove(id) {
  await db.query('DELETE FROM products WHERE id = ?', [id]);
  return true;
}

module.exports = { getAll, getById, create, update, remove };

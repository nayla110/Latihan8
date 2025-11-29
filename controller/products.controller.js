// controller/products.controller.js
exports.getProducts = (req, res) => {
  res.json([{ id: 1, nama: 'Tes Produk' }]);
};

exports.getProductById = (req, res) => {
  res.json({ id: req.params.id, nama: 'Tes Produk ' + req.params.id });
};

exports.createProduct = (req, res) => {
  res.status(201).json(req.body);
};

exports.updateProduct = (req, res) => {
  res.json({ id: req.params.id, ...req.body });
};

exports.deleteProduct = (req, res) => {
  res.json({ message: 'Produk dihapus', id: req.params.id });
};

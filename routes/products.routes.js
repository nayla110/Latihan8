const express = require('express');
const router = express.Router();

const productsController = require('../controller/products.controller');
const { authBearer } = require('../middlewares/auth.middleware');


router.get('/', productsController.getProducts);
router.get('/:id', productsController.getProductById);

router.post('/', authBearer, productsController.createProduct);
router.put('/:id', authBearer, productsController.updateProduct);
router.delete('/:id', authBearer, productsController.deleteProduct);

module.exports = router;

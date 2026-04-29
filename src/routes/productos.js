const express = require('express');
const router = express.Router();

const productosController = require('../controllers/productosController');

router.get('/', productosController.list);
router.post('/add', productosController.save);
router.get('/delete/:id', productosController.delete);
router.get('/update/:id', productosController.update);
router.post('/update/:id', productosController.edit);

module.exports = router;

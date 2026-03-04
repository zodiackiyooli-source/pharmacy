const express = require('express');
const router = express.Router();
const saleController = require('../controllers/saleController');
const authMiddleware = require('../middleware/authMiddleware');

// PROTECTED ROUTES
router.get('/', authMiddleware, saleController.getSales);
router.post('/', authMiddleware, saleController.createSale);
router.get('/stats', authMiddleware, saleController.getSaleStats);

module.exports = router;

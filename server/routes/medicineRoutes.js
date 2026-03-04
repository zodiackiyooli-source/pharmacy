const express = require('express');
const router = express.Router();
const medicineController = require('../controllers/medicineController');

// GET all medicines
router.get('/', medicineController.getMedicines);

// POST add a medicine
router.post('/', medicineController.addMedicine);

// GET expired medicines
router.get('/expired', medicineController.getExpiredMedicines);

// GET required (low stock) medicines
router.get('/required', medicineController.getRequiredMedicines);

// PUT update a medicine
router.put('/:id', medicineController.updateMedicine);

// DELETE a medicine
router.delete('/:id', medicineController.deleteMedicine);

module.exports = router;

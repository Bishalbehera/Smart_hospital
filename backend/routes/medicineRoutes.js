const express = require('express');
const { getMedicines, addMedicine, updateStock } = require('../controllers/medicineController');
const { protect } = require('../middleware/authMiddleware');
const auditLogger = require('../middleware/auditMiddleware');
const router = express.Router();

router.route('/')
  .get(protect, getMedicines)
  .post(protect, auditLogger('Add Medicine', 'Pharmacy'), addMedicine);

router.put('/:id/stock', protect, auditLogger('Update Stock', 'Pharmacy'), updateStock);

module.exports = router;

const express = require('express');
const { generateBill, getBills, payBill } = require('../controllers/billController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
  .post(protect, generateBill)
  .get(protect, getBills);

router.put('/:id/pay', protect, payBill);

module.exports = router;

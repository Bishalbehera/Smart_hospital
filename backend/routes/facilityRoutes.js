const express = require('express');
const { getBeds, updateBedStatus, getBills, createBill } = require('../controllers/facilityController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

// Bed tracking
router.get('/beds', protect, getBeds);
router.put('/beds/:id', protect, admin, updateBedStatus);

// Billing
router.get('/bills', protect, getBills);
router.post('/bills', protect, admin, createBill);

module.exports = router;

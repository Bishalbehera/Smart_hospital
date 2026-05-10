const express = require('express');
const { linkInsurance, submitClaim, getMyInsurance } = require('../controllers/insuranceController');
const { protect } = require('../middleware/authMiddleware');
const auditLogger = require('../middleware/auditMiddleware');
const router = express.Router();

router.route('/')
  .get(protect, getMyInsurance)
  .post(protect, auditLogger('Link Insurance', 'Insurance'), linkInsurance);

router.post('/claims', protect, auditLogger('Submit Claim', 'Insurance'), submitClaim);

module.exports = router;

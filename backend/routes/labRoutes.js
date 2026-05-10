const express = require('express');
const { requestLabTest, getLabTests, updateLabResult } = require('../controllers/labController');
const { protect } = require('../middleware/authMiddleware');
const auditLogger = require('../middleware/auditMiddleware');
const router = express.Router();

router.route('/')
  .get(protect, getLabTests)
  .post(protect, auditLogger('Request Lab Test', 'Lab'), requestLabTest);

router.put('/:id/result', protect, auditLogger('Update Lab Result', 'Lab'), updateLabResult);

module.exports = router;

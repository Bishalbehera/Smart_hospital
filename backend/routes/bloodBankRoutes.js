const express = require('express');
const { getBloodStatus, updateBloodUnits } = require('../controllers/bloodBankController');
const { protect } = require('../middleware/authMiddleware');
const auditLogger = require('../middleware/auditMiddleware');
const router = express.Router();

router.get('/', getBloodStatus);
router.put('/update', protect, auditLogger('Update Blood Bank', 'BloodBank'), updateBloodUnits);

module.exports = router;

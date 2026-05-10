const express = require('express');
const { checkSymptoms, predictDisease } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/check', protect, checkSymptoms);
router.post('/predict', protect, predictDisease);

module.exports = router;

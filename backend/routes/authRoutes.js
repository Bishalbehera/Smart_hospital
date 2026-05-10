const express = require('express');
const { registerUser, authUser, getUserProfile, verifyOTP } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/verify-otp', verifyOTP);
router.get('/profile', protect, getUserProfile);

module.exports = router;

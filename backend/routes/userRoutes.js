const express = require('express');
const { getDoctors, addDoctor, getPatients, getAllDoctors, approveDoctor } = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/doctors', protect, getDoctors);
router.get('/doctors/all', protect, admin, getAllDoctors);
router.post('/doctors', protect, admin, addDoctor);
router.put('/doctors/:id/approve', protect, admin, approveDoctor);
router.get('/patients', protect, getPatients);

module.exports = router;

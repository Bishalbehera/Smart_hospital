const express = require('express');
const { getPatientRecord, updatePatientRecord } = require('../controllers/patientController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/:userId')
  .get(protect, getPatientRecord)
  .post(protect, authorizeRoles('super_admin', 'hospital_admin', 'doctor', 'nurse'), updatePatientRecord);

module.exports = router;

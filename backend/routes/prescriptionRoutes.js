const express = require('express');
const { issuePrescription, getPatientPrescriptions } = require('../controllers/prescriptionController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
  .post(protect, authorizeRoles('doctor', 'super_admin', 'hospital_admin'), issuePrescription);

router.route('/patient/:patientId')
  .get(protect, getPatientPrescriptions);

module.exports = router;
